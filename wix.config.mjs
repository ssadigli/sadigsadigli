// Loads with no flows until the workspace's packages are installed, so `wix` commands still run; once they are,
// it carries the Origami commands, such as `wix origami import-site`.
let flows = []
try {
    import.meta.resolve('@wix/origami-cli-commands/project')
    const { origamiFlow } = await import('@wix/origami-cli-commands/project')
    flows = [origamiFlow()]
} catch (error) {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error
}

export default {
    flows,
}
