import { runAppleScript } from "@raycast/utils";

export default async function setRecordingBackground() {
  await runAppleScript(`
    tell application "System Events"
     	tell desktop 1
     	    -- Set the desktop to my "recording" desktop image
      		set picture to "/Users/bwhstudios/Documents/Screencasting/gray-bg.jpg"
     	end tell
    end tell
  `);
}
