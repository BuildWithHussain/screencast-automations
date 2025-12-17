import { runAppleScript } from "@raycast/utils";

export default async () => {
  await runAppleScript(`
    tell application "System Events"
      -- Show the menu bar
     	tell dock preferences to set autohide menu bar to false
     	-- Show the dock
     	tell dock preferences to set autohide to false
     	-- Show the icons
     	do shell script "defaults delete com.apple.finder CreateDesktop; killall Finder"
    end tell
  `);
};
