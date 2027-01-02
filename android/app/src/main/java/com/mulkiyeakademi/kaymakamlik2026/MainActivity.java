package com.mulkiyeakademi.kaymakamlik2026;

import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applyScreenSecurity();
        disableWebViewDownloads();
    }

    @Override
    public void onResume() {
        super.onResume();
        applyScreenSecurity();
        disableWebViewDownloads();
    }

    private void applyScreenSecurity() {
        if (getWindow() != null) {
            getWindow().setFlags(
                WindowManager.LayoutParams.FLAG_SECURE,
                WindowManager.LayoutParams.FLAG_SECURE
            );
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
}
