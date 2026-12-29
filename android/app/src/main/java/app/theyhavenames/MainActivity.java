package app.theyhavenames;

import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.ViewGroup;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.activity.ComponentActivity;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.SystemBarStyle;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.webkit.WebViewAssetLoader;

/** Opens the game that is packed inside the app (assets/www). Nothing is loaded from the internet. */
public class MainActivity extends ComponentActivity {
    /** A reserved name that exists only inside the app. Never change it: Android keeps the saved farm per address. */
    private static final String HOST = WebViewAssetLoader.DEFAULT_DOMAIN;
    private static final String HOME = "https://" + HOST + "/";

    private WebView web;
    private static long lastCrash;

    @Override
    @SuppressLint("SetJavaScriptEnabled")
    protected void onCreate(Bundle state) {
        int soil = getColor(R.color.soil);
        EdgeToEdge.enable(this, SystemBarStyle.dark(soil), SystemBarStyle.dark(soil));
        super.onCreate(state);

        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(soil);
        web = new WebView(this);
        web.setBackgroundColor(soil);
        frame.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(frame);
        // keeps the game clear of the status bar, the navigation bar, the camera cutout and the keyboard
        ViewCompat.setOnApplyWindowInsetsListener(frame, (v, all) -> {
            Insets i = all.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsetsCompat.CONSUMED;
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Shell(this), "Casca");

        WebViewAssetLoader.AssetsPathHandler assets = new WebViewAssetLoader.AssetsPathHandler(this);
        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/", path -> assets.handle("www/" + (path.isEmpty() || path.endsWith("/") ? path + "index.html" : path)))
                .build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (HOST.equals(url.getHost())) return false;
                if ("https".equals(url.getScheme())) try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url));
                } catch (ActivityNotFoundException ignored) { }
                return true; // outside pages never open inside the app
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                frame.removeView(view);
                view.destroy();
                web = null;
                long now = SystemClock.elapsedRealtime();
                boolean again = lastCrash > 0 && now - lastCrash < 60_000;
                lastCrash = now;
                if (again) finish(); // twice in a minute: stop instead of looping
                else recreate(); // the farm is saved every 5 seconds, so it comes back where it was
                return true;
            }
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (web == null) return;
                // the game closes what is open; on the privacy and terms pages, there is no game to ask
                web.evaluateJavascript("window.batata?batata.voltar():null", closed -> {
                    if ("true".equals(closed) || web == null) return;
                    if ("null".equals(closed) && web.canGoBack()) web.goBack();
                    else moveTaskToBack(true);
                });
            }
        });

        web.loadUrl(HOME);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause(); // stops the music and saves
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
