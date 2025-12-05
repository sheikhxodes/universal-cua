import { Sandbox } from '@e2b/desktop'

async function main() {
  // Start a new desktop sandbox
  const desktop = await Sandbox.create()
  console.log('Desktop sandbox created', desktop.sandboxId)

  // Launch an application
  console.log('Launching Google Chrome')
  await desktop.launch('google-chrome') // or vscode, firefox, etc.

  // Wait 15s for the application to open
  await desktop.wait(15000)

  // Stream the application's window
  // Note: there can be only one stream at a time
  // You need to stop the current stream before streaming another application
  console.log('Starting to stream Google Chrome')
  await desktop.stream.start({
    windowId: await desktop.getCurrentWindowId(), // if not provided the whole desktop will be streamed
    requireAuth: true,
  })

  // Get the stream auth key
  const authKey = desktop.stream.getAuthKey()

  // Print the stream URL
  console.log('Stream URL:', desktop.stream.getUrl({ authKey }))

  // Do some actions in the application
  console.log('Writing to Google Chrome')
  await desktop.write('What is the capital of Germany?')

  console.log('Pressing Enter')
  await desktop.press('Enter')

  // wait 15s for page to load
  console.log('Waiting 15s')
  await desktop.wait(15000)

  // Stop the stream
  console.log('Stopping the stream')
  await desktop.stream.stop()

  // Open another application
  console.log('Launching VS Code')
  await desktop.launch('code')

  // Wait 15s for the application to open
  await desktop.wait(15000)

  // Start streaming the new application
  console.log('Starting to stream VS Code')
  await desktop.stream.start({
    windowId: await desktop.getCurrentWindowId(), // if not provided the whole desktop will be streamed
    requireAuth: true,
  })

  // Get the stream auth key
  const authKey2 = desktop.stream.getAuthKey()

  // Print the stream URL
  console.log('Stream URL:', desktop.stream.getUrl({ authKey: authKey2 }))

  // Kill the sandbox after the tasks are finished
  // await desktop.kill()
}

main()
