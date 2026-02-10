import { applicationsData } from '~/data/applications'

export default defineEventHandler(async () => {

  await new Promise(resolve => setTimeout(resolve, 1000))
  
  return applicationsData
})