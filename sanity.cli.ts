import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '5nkdr2an',
    dataset: 'production'
  },
  deployment: {
    autoUpdates: true,
    appId: 'x804hwfed6gmj3xr2ipeqxsa',
  }
})
