#!/bin/sh
# Opens the real app on an emulator with the internet off, plays a little, closes it and opens it again.
set -eu
out=shots; mkdir -p $out
shot() { adb exec-out screencap -p > "$out/$1.png"; }
adb install -r android/app/build/outputs/apk/release/app-release.apk
adb shell svc wifi disable; adb shell svc data disable
adb logcat -c
adb shell am start -W -n app.theyhavenames/.MainActivity
sleep 12; shot 1-open
W=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); X=$((${W%x*} / 2)); Y=$((${W#*x} * 45 / 100))
i=0; while [ $i -lt 25 ]; do adb shell input tap $X $Y; i=$((i + 1)); done
sleep 7; shot 2-tapped
adb shell input keyevent BACK; sleep 2
adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' || true
shot 3-back-leaves
adb shell am force-stop app.theyhavenames
adb shell am start -W -n app.theyhavenames/.MainActivity
sleep 8; shot 4-reopened
adb logcat -d > $out/log.txt
grep -E 'chromium.*CONSOLE|FATAL EXCEPTION|AndroidRuntime: |CrRendererMain  >>>' $out/log.txt || true
adb shell pidof app.theyhavenames
if grep -qE 'FATAL EXCEPTION|CrRendererMain  >>>' $out/log.txt; then echo 'the app crashed'; exit 1; fi
