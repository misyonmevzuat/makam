package com.mulkiyeakademi.kaymakamlik2026;

import android.content.res.ColorStateList;
import android.graphics.Color;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {
    private static final int SPLASH_BG_COLOR = Color.parseColor("#162534");
    private static final int SPLASH_ACCENT_COLOR = Color.parseColor("#D4AF37");
    private static final long SPLASH_TIMEOUT_MS = 8000L;

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final Runnable splashTimeoutRunnable = this::hideSplashOverlay;
    private View splashOverlay;
    private boolean splashDismissed = false;
    private boolean webViewListenerAttached = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applyScreenSecurity();
        setupWebViewBackground();
        disableWebViewDownloads();
        showSplashOverlay();
        attachSplashDismissListener();
    }

    @Override
    public void onResume() {
        super.onResume();
        applyScreenSecurity();
        setupWebViewBackground();
        disableWebViewDownloads();
    }

    @Override
    public void onDestroy() {
        mainHandler.removeCallbacks(splashTimeoutRunnable);
        super.onDestroy();
    }

    private void applyScreenSecurity() {
        if (getWindow() != null) {
            getWindow().setFlags(
                WindowManager.LayoutParams.FLAG_SECURE,
                WindowManager.LayoutParams.FLAG_SECURE
            );
        }
    }

    private void setupWebViewBackground() {
        if (getBridge() == null) return;
        WebView webView = getBridge().getWebView();
        if (webView != null) {
            webView.setBackgroundColor(SPLASH_BG_COLOR);
        }
    }

    private void disableWebViewDownloads() {
        if (getBridge() == null) return;
        WebView webView = getBridge().getWebView();
        if (webView == null) return;
        webView.setDownloadListener((url, userAgent, contentDisposition, mimetype, contentLength) -> {
            // Dosya indirme devre dışı bırakıldı.
        });
    }

    private void showSplashOverlay() {
        if (splashDismissed || splashOverlay != null) return;
        ViewGroup contentRoot = findViewById(android.R.id.content);
        if (contentRoot == null) return;

        FrameLayout overlay = new FrameLayout(this);
        overlay.setBackgroundColor(SPLASH_BG_COLOR);
        overlay.setClickable(true);
        overlay.setFocusable(true);
        overlay.setLayoutParams(new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT
        ));

        LinearLayout centerBox = new LinearLayout(this);
        centerBox.setOrientation(LinearLayout.VERTICAL);
        centerBox.setGravity(Gravity.CENTER_HORIZONTAL);
        FrameLayout.LayoutParams centerParams = new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT,
            ViewGroup.LayoutParams.WRAP_CONTENT,
            Gravity.CENTER
        );
        centerBox.setLayoutParams(centerParams);

        int logoSizePx = Math.round(TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP, 184, getResources().getDisplayMetrics()
        ));
        ImageView logoView = new ImageView(this);
        logoView.setImageResource(R.drawable.splash_logo);
        logoView.setScaleType(ImageView.ScaleType.FIT_CENTER);
        logoView.setLayoutParams(new LinearLayout.LayoutParams(logoSizePx, logoSizePx));
        centerBox.addView(logoView);

        int barTopMarginPx = Math.round(TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP, 24, getResources().getDisplayMetrics()
        ));
        int barSizePx = Math.round(TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP, 28, getResources().getDisplayMetrics()
        ));
        ProgressBar progressBar = new ProgressBar(this, null, android.R.attr.progressBarStyleSmall);
        progressBar.setIndeterminate(true);
        progressBar.setIndeterminateTintList(ColorStateList.valueOf(SPLASH_ACCENT_COLOR));
        LinearLayout.LayoutParams progressParams = new LinearLayout.LayoutParams(barSizePx, barSizePx);
        progressParams.topMargin = barTopMarginPx;
        progressBar.setLayoutParams(progressParams);
        centerBox.addView(progressBar);

        overlay.addView(centerBox);
        contentRoot.addView(overlay);
        splashOverlay = overlay;

        mainHandler.postDelayed(splashTimeoutRunnable, SPLASH_TIMEOUT_MS);
    }

    private void attachSplashDismissListener() {
        if (webViewListenerAttached || getBridge() == null) return;
        webViewListenerAttached = true;
        getBridge().addWebViewListener(new WebViewListener() {
            @Override
            public void onPageLoaded(WebView webView) {
                hideSplashOverlay();
            }

            @Override
            public void onReceivedError(WebView webView) {
                hideSplashOverlay();
            }
        });
    }

    private void hideSplashOverlay() {
        mainHandler.removeCallbacks(splashTimeoutRunnable);
        if (splashDismissed) return;
        splashDismissed = true;
        runOnUiThread(() -> {
            if (splashOverlay == null) return;
            final View overlayToRemove = splashOverlay;
            splashOverlay = null;
            overlayToRemove.animate()
                .alpha(0f)
                .setDuration(260L)
                .withEndAction(() -> {
                    ViewGroup parent = (ViewGroup) overlayToRemove.getParent();
                    if (parent != null) {
                        parent.removeView(overlayToRemove);
                    }
                })
                .start();
        });
    }
}
