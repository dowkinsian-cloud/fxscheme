import { lazy, Suspense } from 'react';
import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import { cleanupUrl, handleOAuthCallback } from '@/external/deriv-core';
import ChunkLoader from '@/components/loader/chunk-loader';
import LocalStorageSyncWrapper from '@/components/localStorage-sync-wrapper';
import RoutePromptDialog from '@/components/route-prompt-dialog';
import { useAccountSwitching } from '@/hooks/useAccountSwitching';
import { useLanguageFromURL } from '@/hooks/useLanguageFromURL';
import { StoreProvider } from '@/hooks/useStore';
import { isPreviewMode, PREVIEW_BASE_PATH } from '@/utils/is-preview-mode';
import { localize, TranslationProvider } from '@deriv-com/translations';
import CoreStoreProvider from './CoreStoreProvider';
import i18nInstance from './i18n';
import './app-root.scss';

const Layout = lazy(() => import('../components/layout'));
const AppRoot = lazy(() => import('./app-root'));import<button
  onClick={() => {
    const socket = connectToDeriv();

    socket.onopen = () => {
      alert("Connected to Deriv!");
    };
  }}
>
  Connect to Deriv
</button> {356eh0DViVJm6icMAMMwg } from "./lib/deriv";
import React, { useState } from "react";
import "./App.css";

type Tab = "Home" | "CFDs" | "Options" | "Portfolio";

const markets = [
  { name: "Volatility 100 (1s) Index", price: "1397.98", change: "+0.90%" },
  { name: "Volatility 10 (1s) Index", price: "9463.37", change: "+0.02%" },
  { name: "Volatility 25 (1s) Index", price: "897769.00", change: "-0.07%" },
  { name: "Volatility 10 Index", price: "4831.95", change: "+0.03%" },
  { name: "Volatility 75 (1s) Index", price: "3947.62", change: "+0.17%" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const [account, setAccount] = useState("Demo");
  const [botRunning, setBotRunning] = useState(false);
  const [botPage, setBotPage] = useState("Dashboard");
  const [market, setMarket] = useState(markets[0].name);
  const [stake, setStake] = useState("1");

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">P<span>RO</span> TRADERS</div>
        <div className="top-actions">
          <button aria-label="Notifications">♧</button>
          <button aria-label="Profile">●</button>
        </div>
      </header>

      <div className="account-switch">
        <button
          className={account === "Real" ? "selected" : ""}
          onClick={() => setAccount("Real")}
        >
          Real
        </button>
        <button
          className={account === "Demo" ? "selected" : ""}
          onClick={() => setAccount("Demo")}
        >
          Demo
        </button>
      </div>

      {tab === "Home" && (
        <main>
          <section className="welcome">
            <p>Welcome to Pro Traders</p>
            <h1>Explore the markets</h1>
            <p className="muted">
              Your trading dashboard and strategy workspace.
            </p>
          </section>

          <section className="account-card">
            <div className="card-top">
              <span>{account} account</span>
              <span className="status">● Connected UI</span>
            </div>
            <p className="muted">Estimated total value</p>
            <h1>0.00 USD</h1>
            <div className="quick-actions">
              <button onClick={() => setTab("Portfolio")}>
                <b className="circle">+</b>
                Deposit
              </button>
              <button onClick={() => setTab("Portfolio")}>
                <b className="circle">⇄</b>
                Transfer
              </button>
              <button onClick={() => setTab("Portfolio")}>
                <b className="circle">−</b>
                Withdraw
              </button>
            </div>
          </section>

          <section className="section">
            <h2>My trading accounts</h2>
            <div className="account-grid">
              {["CFDs | Standard", "cTrader", "Options"].map((name) => (
                <button className="account-tile" key={name}>
                  <span className="tile-icon">↗</span>
                  <strong>{name}</strong>
                  <span>0.00 USD</span>
                </button>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Most traded markets</h2>
            <div className="market-grid">
              {markets.map((item) => (
                <button
                  className="market-card"
                  key={item.name}
                  onClick={() => {
                    setMarket(item.name);
                    setTab("CFDs");
                  }}
                >
                  <span className="candles">▂▅▃▆</span>
                  <strong>{item.name}</strong>
                  <b>{item.price}</b>
                  <span
                    className={
                      item.change.startsWith("-") ? "negative" : "positive"
                    }
                  >
                    {item.change} <small>(5m)</small>
                  </span>
                </button>
              ))}
            </div>
            <p className="muted">
              Sample interface values only. Connect an authorized live data
              source before displaying market prices.
            </p>
          </section>

          <section className="section">
            <h2>Explore Pro Traders</h2>
            <div className="explore-grid">
              {["Trading", "Bot Builder", "Charts"].map((item) => (
                <button
                  key={item}
                  onClick={() => setTab(item === "Trading" ? "CFDs" : "Options")}
                >
                  <span>◈</span>
                  {item}
                </button>
              ))}
            </div>
          </section>
        </main>
      )}

      {tab === "CFDs" && (
        <main className="section">
          <h1>Trading</h1>
          <div className="panel">
            <label>Market</label>
            <select value={market} onChange={(e) => setMarket(e.target.value)}>
              {markets.map((item) => (
                <option key={item.name}>{item.name}</option>
              ))}
            </select>
            <div className="chart-placeholder">
              <span>{market}</span>
              <div className="chart-lines">⌁⌁⌁⌁⌁</div>
              <p>Trading chart will appear here</p>
            </div>
            <label>Trade amount (USD)</label>
            <input type="number" min="1" defaultValue="1" />
            <div className="trade-actions">
              <button className="buy">Buy</button>
              <button className="sell">Sell</button>
            </div>
            <p className="muted">
              Connect your authorized Deriv account to enable trading.
            </p>
          </div>
        </main>
      )}

      {tab === "Options" && (
        <main className="section">
          <h1>Bot Builder</h1>
          <div className="bot-tabs">
            {["Dashboard", "Bot Builder", "Charts"].map((item) => (
              <button
                className={botPage === item ? "active" : ""}
                key={item}
                onClick={() => setBotPage(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {botPage === "Dashboard" ? (
            <div className="panel">
              <h2>Load or build your bot</h2>
              <p>Start with a quick strategy or build your own.</p>
              <button onClick={() => setBotPage("Bot Builder")}>
                Open Bot Builder
              </button>
            </div>
          ) : botPage === "Bot Builder" ? (
            <div className="panel">
              <h2>Trade parameters</h2>
              <label>Market</label>
              <select>
                {markets.map((item) => (
                  <option key={item.name}>{item.name}</option>
                ))}
              </select>

              <label>Trade type</label>
              <select>
                <option>Rise / Fall</option>
                <option>Higher / Lower</option>
              </select>

              <label>Stake (USD)</label>
              <input
                type="number"
                min="1"
                value={stake}
                onChange={(e) => setStake(e.target.value)}
              />

              <div className="block">
                1. Trade parameters
                <p>Choose your market and trade settings.</p>
              </div>
              <div className="block">
                2. Purchase conditions
                <p>Configure your strategy conditions.</p>
              </div>

              <button
                className="run-button"
                onClick={() => setBotRunning(!botRunning)}
              >
                {botRunning ? "Stop" : "Run"}
              </button>
              <p className="muted">
                {botRunning
                  ? "Demo interface running. No trades are being placed."
                  : "Bot is not running"}
              </p>
            </div>
          ) : (
            <div className="panel">
              <h2>Charts</h2>
              <p>Connect a live chart provider to display market data.</p>
            </div>
          )}
        </main>
      )}

      {tab === "Portfolio" && (
        <main className="section">
          <div className="portfolio-header">
            <h1>Portfolio</h1>
            <p className="muted">Estimated total value</p>
            <h1>0.00 USD</h1>
          </div>
          <div className="portfolio-tabs">
            {["Overview", "Wallet", "Partners", "Trading", "P2P"].map(
              (item) => (
                <button key={item}>{item}</button>
              )
            )}
          </div>
          <div className="panel">
            <h2>Wallet</h2>
            <p>Available balance: 0.00 USD</p>
            <div className="quick-actions">
              <button>Deposit</button>
              <button>Transfer</button>
              <button>Withdraw</button>
            </div>
          </div>
          <div className="panel">
            <h2>Trading accounts</h2>
            <p>CFDs | Standard — 0.00 USD</p>
            <p>cTrader — 0.00 USD</p>
            <p>Options — 0.00 USD</p>
          </div>
        </main>
      )}

      <nav className="bottom-nav">
        {(["Home", "CFDs", "Options", "Portfolio"] as Tab[]).map((item) => (
          <button
            className={tab === item ? "nav-active" : ""}
            key={item}
            onClick={() => setTab(item)}
          >
            <span>
              {item === "Home"
                ? "⌂"
                : item === "CFDs"
                  ? "♧"
                  : item === "Options"
                    ? "↗"
                    : "▣"}
            </span>
            {item}
          </button>
        ))}
      </nav>
    </div>
  );
}


/**
 * Component wrapper to handle language URL parameter
 * Uses the useLanguageFromURL hook to process language switching
 */
const LanguageHandler = ({ children }: { children: React.ReactNode }) => {
    useLanguageFromURL();
    return <>{children}</>;
};

// The static preview build is served under /bot/preview (see rsbuild.config.ts
// assetPrefix), so React Router must resolve routes under that prefix. Standalone
// partner deploys are served at the root, so no basename there.
const routerBasename = isPreviewMode() ? PREVIEW_BASE_PATH : undefined;

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route
            path='/'
            element={
                <Suspense
                    fallback={<ChunkLoader message={localize('Please wait while we connect to the server...')} />}
                >
                    <TranslationProvider defaultLang='EN' i18nInstance={i18nInstance}>
                        <LanguageHandler>
                            <StoreProvider>
                                <LocalStorageSyncWrapper>
                                    <RoutePromptDialog />
                                    <CoreStoreProvider>
                                        <Layout />
                                    </CoreStoreProvider>
                                </LocalStorageSyncWrapper>
                            </StoreProvider>
                        </LanguageHandler>
                    </TranslationProvider>
                </Suspense>
            }
        >
            {/* All child routes will be passed as children to Layout */}
            <Route index element={<AppRoot />} />
            {/* App Builder embeds the template at /preview — render the same app shell */}
            <Route path='preview' element={<AppRoot />} />
        </Route>
    ),
    { basename: routerBasename }
);

/**
 * Main App component
 *
 * Responsibilities:
 * 1. OAuth callback handling (via vendored deriv-core handleOAuthCallback)
 * 2. Account switching from URL (via useAccountSwitching hook)
 * 3. Router provider setup
 */
function App() {
    // Handle account switching via URL parameter
    useAccountSwitching();

    React.useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        if (!urlParams.has('code')) return;

        const handleCallback = async () => {
            try {
                const authInfo = await handleOAuthCallback(window.location.href, {
                    clientId: process.env.NEXT_PUBLIC_DERIV_APP_ID || '',
                    redirectUri: window.location.origin,
                    scopes: 'trade',
                });

                const { DerivWSAccountsService } = await import('@/services/derivws-accounts.service');
                const accounts = await DerivWSAccountsService.fetchAccountsList(authInfo.access_token);

                if (accounts && accounts.length > 0) {
                    DerivWSAccountsService.storeAccounts(accounts);
                    const firstAccount = accounts[0];
                    localStorage.setItem('active_loginid', firstAccount.account_id);
                    const isDemo =
                        firstAccount.account_id.startsWith('VRT') || firstAccount.account_id.startsWith('VRTC');
                    localStorage.setItem('account_type', isDemo ? 'demo' : 'real');

                    const { api_base } = await import('@/external/bot-skeleton');
                    await api_base.init(true);
                } else {
                    console.error('No accounts returned after authentication');
                }
            } catch (error) {
                console.error('OAuth callback error:', error);
            } finally {
                cleanupUrl(window.location.origin);
            }
        };

        handleCallback();
    }, []);

    return <RouterProvider router={router} />;
}

export default App;
<button
  onClick={() => {
    const socket = connectToDeriv(356eh0DViVJm6icMAMMwg);

    socket.onopen = () => { deriv id 356eh0DViVJm6icMAMMwg} 
      alert("Connected to Deriv!");
    };
  }}
>
  Connect to Deriv
</button>356eh0DViVJm6icMAMMwg