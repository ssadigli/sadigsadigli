#!/usr/bin/env node
import { existsSync } from 'node:fs'
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

async function updateGitignore(destination, names) {
    const file = join(destination, '.gitignore')
    const previous = existsSync(file) ? await readFile(file, 'utf8') : ''
    const rules = names.sort().map(name => '/' + name.replace(/[\\*?\[\]]/g, '\\$&') + '/')
    const block = ['# BEGIN Origami skills', ...rules, '# END Origami skills'].join('\n')
    const managed = /^# BEGIN Origami skills\r?\n[\s\S]*?^# END Origami skills\r?$/m
    const next = managed.test(previous)
        ? previous.replace(managed, () => block)
        : previous + (previous && !previous.endsWith('\n') ? '\n' : '') + block + '\n'
    if (next !== previous) await writeFile(file, next)
}

// The user's Conductor variants, as the CLI saved them when it last conducted the origami-cli scope, with
// ORIGAMI_EXPERIMENTS (`id:B,other:A` or `id#B|other#A`) on top. None: every experiment is closed.
async function readVariants() {
    let saved = {}
    try {
        saved = JSON.parse(await readFile(join(homedir(), '.origami', 'experiments.json'), 'utf8')).variants ?? {}
    } catch {}
    const overrides = {}
    for (const entry of (process.env.ORIGAMI_EXPERIMENTS ?? '').split(/[,|]/)) {
        const [id, variant] = entry.split(/[:#]/).map(part => part.trim())
        if (id && variant) overrides[id] = variant
    }
    return { ...saved, ...overrides }
}

// Exit codes through process.exitCode: the script has no dependencies of its own, so no BI to flush first.
const skip = process.env.SKIP_ORIGAMI_SKILLS_SYNC ?? 'false'
if (skip !== 'true' && skip !== 'false') {
    console.error("SKIP_ORIGAMI_SKILLS_SYNC must be 'true' or 'false'.")
    process.exitCode = 1
} else if (skip === 'false') {
    const packagePath = 'node_modules/@wix/origami-skills'
    const nestedPackage = join(root, 'packages/site-app', packagePath)
    const installedPackage = existsSync(nestedPackage) ? nestedPackage : join(root, packagePath)
    const source = join(installedPackage, 'skills')
    try {
        const skills = (await readdir(source, { withFileTypes: true })).filter(entry => entry.isDirectory())
        if (!skills.length) throw new Error('No skills found in ' + source)
        // A release with lib/copy-skills.mjs leaves out the text of the experiments the user isn't in; an older one is copied as is.
        const copier = join(installedPackage, 'lib/copy-skills.mjs')
        const renderSkills = existsSync(copier) ? (await import(pathToFileURL(copier).href)).renderSkills : undefined
        const variants = renderSkills ? await readVariants() : {}
        for (const target of ['.claude/skills', '.agents/skills']) {
            const destination = join(root, target)
            await mkdir(destination, { recursive: true })
            await updateGitignore(destination, skills.map(skill => skill.name))
            if (renderSkills) {
                renderSkills({ from: source, to: destination, variants, skills: skills.map(skill => skill.name) })
                continue
            }
            for (const { name } of skills) {
                const folder = join(destination, name)
                await rm(folder, { recursive: true, force: true })
                await cp(join(source, name), folder, { recursive: true })
            }
        }
    } catch (error) {
        console.error(error.code === 'ENOENT' && error.path === source
            ? 'Missing module @wix/origami-skills or its skills directory. Run yarn install in the exported workspace root.'
            : error.message)
        process.exitCode = 1
    }
}
