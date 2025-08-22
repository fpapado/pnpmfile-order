module.exports = {
  hooks: {
    updateConfig(config) {
      console.log("own pnpmfile updateConfig");
      return Object.assign(config, {
        verifyDepsBeforeRun: "prompt",
      });
    },
  },
};
