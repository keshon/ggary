export const signIn = async () => {
  await new Promise(resolve => setTimeout(resolve, 450))
  return { message: 'This example is not connected to an authentication service.' }
}
