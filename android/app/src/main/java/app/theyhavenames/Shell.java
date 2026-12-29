package app.theyhavenames;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.net.Uri;
import android.util.Base64;
import android.webkit.JavascriptInterface;

import androidx.core.content.FileProvider;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

/** What the game may ask Android to do. In the game, this is window.Casca. */
class Shell {
    private final Activity activity;

    Shell(Activity activity) { this.activity = activity; }

    @JavascriptInterface
    public void compartilha(String png, String text) {
        try {
            File dir = new File(activity.getCacheDir(), "cards");
            if (!dir.isDirectory() && !dir.mkdirs()) return;
            File card = new File(dir, "they-have-names.png");
            try (FileOutputStream out = new FileOutputStream(card)) { out.write(Base64.decode(png, Base64.DEFAULT)); }
            Uri uri = FileProvider.getUriForFile(activity, activity.getPackageName() + ".cards", card);
            Intent send = new Intent(Intent.ACTION_SEND).setType("image/png")
                    .putExtra(Intent.EXTRA_STREAM, uri).putExtra(Intent.EXTRA_TEXT, text)
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            send.setClipData(ClipData.newUri(activity.getContentResolver(), "They Have Names", uri));
            activity.runOnUiThread(() -> activity.startActivity(Intent.createChooser(send, null)));
        } catch (IOException | IllegalArgumentException ignored) { }
    }

    @JavascriptInterface
    public void copia(String text) {
        activity.runOnUiThread(() -> activity.getSystemService(ClipboardManager.class)
                .setPrimaryClip(ClipData.newPlainText("They Have Names", text)));
    }
}
