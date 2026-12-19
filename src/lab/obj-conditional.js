

const statementCLIStringCreation = (packageManager, stringArgv) => {

   
    const cliStmt = {
      npm:  `npm install ${stringArgv.pkg} ${stringArgv.workspaces} ${stringArgv.flagsOpts === undefined || stringArgv.flagsOpts === null ? "" : stringArgv.flagsOpts}`,
      pnpm:  `pnpm add ${stringArgv.flagsOpts === undefined || stringArgv.flagsOpts === null ? "" : stringArgv.flagsOpts} ${stringArgv.pkg} ${stringArgv.workspaces}`,
      yarn1: `yarn workspace ${stringArgv.workspaces} add ${stringArgv.pkg} ${stringArgv.flagsOpts}`,
      yarn2: `yarn ${stringArgv.workspaces.includes(",") ? `workspaces foreach -R --from {${stringArgv.workspaces}}` : `workspace ${stringArgv.workspaces}`} add ${stringArgv.pkg} ${stringArgv.flagsOpts === undefined || stringArgv.flagsOpts === null ? "" : stringArgv.flagsOpts}`,
    }
 // TODO: make the yarn case more dinamical
    return cliStmt[packageManager]
}

console.log(statementCLIStringCreation("yarn1", {pkg: "cors tsup", workspaces: "client", flagsOpts: "--save-dev"}))