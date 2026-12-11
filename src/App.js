import React, { useCallback, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import './App.css';
import demoBuildings from './demoBuildings';
import MapView from './MapView';

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 10.1c0 5-7 11.4-7 11.4S5 15.1 5 10.1a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3.5 6.5 5.7-3 5.6 3 5.7-3v14l-5.7 3-5.6-3-5.7 3v-14Z" />
      <path d="M9.2 3.8v13.8m5.6-11.1v13.8" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z" transform="translate(0 2)" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

function BuildingIllustration({ index }) {
  const shape = index % 4;

  return (
    <svg className="building-art" viewBox="0 0 320 190" aria-hidden="true">
      <circle className="building-art__sun" cx={shape === 1 ? 244 : 74} cy="43" r="20" />
      <path className="building-art__hill" d="M0 151c54-21 91-12 137 0s108 13 183-9v48H0Z" />
      <path className="building-art__ground" d="M0 169c86-16 185 9 320-12v33H0Z" />
      {shape === 0 && (
        <g>
          <path className="building-art__roof" d="m71 76 89-43 89 43v14H71Z" />
          <path className="building-art__facade" d="M83 89h154v72H83z" />
          <path className="building-art__accent" d="M151 89h18v72h-18z" />
          <path className="building-art__window" d="M101 104h15v23h-15zm27 0h15v23h-15zm53 0h15v23h-15zm27 0h15v23h-15zM101 137h15v24h-15zm107 0h15v24h-15z" />
          <path className="building-art__door" d="M145 135h30v26h-30z" />
        </g>
      )}
      {shape === 1 && (
        <g>
          <path className="building-art__roof" d="m85 83 75-48 75 48v12H85Z" />
          <path className="building-art__facade" d="M94 95h132v66H94z" />
          <path className="building-art__tower" d="M136 47h48v114h-48z" />
          <path className="building-art__tower-roof" d="m130 47 30-28 30 28Z" />
          <path className="building-art__window" d="M106 106h15v21h-15zm99 0h15v21h-15zm-52-43h14v22h-14zm0 38h14v22h-14z" />
          <path className="building-art__door" d="M151 132h18v29h-18z" />
        </g>
      )}
      {shape === 2 && (
        <g>
          <path className="building-art__roof" d="M83 69h154v21H83z" />
          <path className="building-art__facade" d="M94 90h132v71H94z" />
          <path className="building-art__accent" d="M82 157h156v7H82z" />
          <path className="building-art__window" d="M108 103h17v24h-17zm33 0h17v24h-17zm55 0h17v24h-17zm-88 38h17v20h-17zm33 0h17v20h-17zm55 0h17v20h-17zm33 0h17v20h-17z" />
          <path className="building-art__door" d="M169 137h23v24h-23z" />
        </g>
      )}
      {shape === 3 && (
        <g>
          <path className="building-art__roof" d="m77 91 83-47 83 47v9H77Z" />
          <path className="building-art__facade" d="M89 99h142v63H89z" />
          <path className="building-art__accent" d="M75 158h170v7H75z" />
          <path className="building-art__window" d="M105 111h19v28h-19zm36 0h19v28h-19zm55 0h19v28h-19zm-91 35h19v16h-19zm109 0h19v16h-19z" />
          <path className="building-art__door" d="M165 139h25v23h-25z" />
        </g>
      )}
      <path className="building-art__shadow" d="M50 164h220v4H50z" />
    </svg>
  );
}

function BuildingCard({ building, index, selected, onSelect }) {
  return (
    <button
      className={`building-card${selected ? ' building-card--selected' : ''}`}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(building.id)}
    >
      <div className={`building-card__art building-card__art--${index % 4}`}>
        <BuildingIllustration index={index} />
        <span className="building-card__preview-tag">ILLUSTRATION</span>
        <span className="building-card__index">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <span className="building-card__copy">
        <span className="building-card__name">{building.name}</span>
        <span className="building-card__place">
          <PinIcon />
          {building.area}
        </span>
      </span>
    </button>
  );
}

function BuildingDetails({ building, index }) {
  return (
    <aside className="details-panel" aria-label="Selected building details">
      <div className="details-panel__heading">
        <span className="eyebrow">YOUR SELECTED PLACE</span>
        <span className="details-panel__counter">{String(index + 1).padStart(2, '0')} / 08</span>
      </div>
      <div className={`details-panel__art building-card__art--${index % 4}`}>
        <BuildingIllustration index={index} />
        <span className="building-card__preview-tag">ILLUSTRATION</span>
      </div>
      <div className="details-panel__content">
        <span className="details-panel__label">SAMPLE LISTING</span>
        <h2>{building.name}</h2>
        <p className="details-panel__location"><PinIcon />{building.area}, Manchester</p>
        <div className="details-panel__divider" />
        <span className="eyebrow">A LITTLE HISTORY</span>
        <p className="details-panel__summary">
          A researched history summary will appear here once the approved heritage sources and backend are connected.
        </p>
        <div className="details-panel__note">
          <span className="details-panel__note-mark">i</span>
          <span>This preview uses sample place data. It does not retrieve NHLE records or generate history.</span>
        </div>
      </div>
      <div className="details-panel__footer">
        <span className="details-panel__footer-dot" />
        PREVIEW CONTENT · NOT VERIFIED AGAINST NHLE
      </div>
    </aside>
  );
}

function AccountPreview({ onClose }) {
  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="account-preview"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-preview-title"
      >
        <button className="icon-button account-preview__close" type="button" onClick={onClose} aria-label="Close account preview">
          <CloseIcon />
        </button>
        <div className="account-preview__icon"><SettingsIcon /></div>
        <span className="eyebrow">ACCOUNT SETTINGS</span>
        <h2 id="account-preview-title">Not connected yet</h2>
        <p>
          Account management will be added after an authentication provider is approved. This prototype does not collect or store account details.
        </p>
        <button className="button button--primary" type="button" onClick={onClose}>Back to discovery</button>
      </section>
    </div>
  );
}

function App() {
  const [activeView, setActiveView] = useState('grid');
  const [selectedBuildingId, setSelectedBuildingId] = useState(demoBuildings[0].id);
  const [accountPreviewOpen, setAccountPreviewOpen] = useState(false);
  const selectedIndex = demoBuildings.findIndex((building) => building.id === selectedBuildingId);
  const selectedBuilding = demoBuildings[selectedIndex];
  const selectBuilding = useCallback((buildingId) => {
    setSelectedBuildingId(buildingId);
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Hearth home">
          <span className="brand__mark"><span /></span>
          <span className="brand__name">hearth<span>.</span></span>
          <span className="brand__descriptor">HERITAGE, NEARBY</span>
        </a>
        <div className="topbar__location">
          <PinIcon />
          <span>Manchester, UK</span>
          <span className="topbar__location-tag">SAMPLE AREA</span>
        </div>
        <div className="topbar__actions">
          <span className="preview-status"><span />PREVIEW</span>
          <button
            className="icon-button"
            type="button"
            aria-label="Open account settings preview"
            onClick={() => setAccountPreviewOpen(true)}
          >
            <SettingsIcon />
          </button>
          <span className="topbar__avatar" aria-hidden="true">H</span>
        </div>
      </header>

      <main className="page">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero__copy">
            <span className="eyebrow hero__eyebrow"><span className="hero__eyebrow-line" /> A DIFFERENT WAY TO SEE THE CITY</span>
            <h1 id="page-title">Look closer.<br /><em>Find the stories.</em></h1>
            <p>Discover the listed places that make a city more than its usual landmarks.</p>
          </div>
          <div className="hero__aside">
            <div className="hero__compass"><span>✳</span></div>
            <div>
              <span className="eyebrow">START EXPLORING</span>
              <p>Eight illustrative places<br />around Manchester.</p>
            </div>
          </div>
          <span className="hero__watermark" aria-hidden="true">H</span>
        </section>

        <div className="workspace">
          <section className="discovery" aria-labelledby="results-title">
            <div className="discovery__heading">
              <div>
                <span className="eyebrow">THE BUILT PAST, AROUND YOU</span>
                <h2 id="results-title">Explore the collection <span>({demoBuildings.length})</span></h2>
                <p>Sample places in Manchester · demo data only</p>
              </div>
              <div className="view-switch" role="group" aria-label="Choose discovery view">
                <button
                  type="button"
                  className={activeView === 'grid' ? 'view-switch__button is-active' : 'view-switch__button'}
                  aria-pressed={activeView === 'grid'}
                  data-testid="view-grid"
                  onClick={() => setActiveView('grid')}
                >
                  <GridIcon /> Grid
                </button>
                <button
                  type="button"
                  className={activeView === 'map' ? 'view-switch__button is-active' : 'view-switch__button'}
                  aria-pressed={activeView === 'map'}
                  data-testid="view-map"
                  onClick={() => setActiveView('map')}
                >
                  <MapIcon /> Map
                </button>
              </div>
            </div>

            <div className="prototype-notice" role="status">
              <span className="prototype-notice__symbol">i</span>
              <p><strong>Prototype data:</strong> These example locations and map points are illustrative, not verified NHLE records. Live location search, style/epoch filters, account services, and generated histories are not connected.</p>
            </div>

            {activeView === 'grid' ? (
              <div className="building-grid" aria-label="Illustrative building places">
                {demoBuildings.map((building, index) => (
                  <BuildingCard
                    key={building.id}
                    building={building}
                    index={index}
                    selected={building.id === selectedBuildingId}
                    onSelect={selectBuilding}
                  />
                ))}
              </div>
            ) : (
              <div className="map-frame">
                <div className="map-frame__label"><span /> OPENSTREETMAP · SAMPLE POINTS</div>
                <MapView
                  buildings={demoBuildings}
                  selectedBuildingId={selectedBuildingId}
                  onSelect={selectBuilding}
                />
              </div>
            )}

            <div className="discovery__footer">
              <span>Illustrative preview content</span>
              <span>Map © OpenStreetMap contributors</span>
            </div>
          </section>

          <BuildingDetails building={selectedBuilding} index={selectedIndex} />
        </div>

        <footer className="page-footer">
          <span>HEARTH <span className="page-footer__dot">·</span> A LISTED BUILDINGS DISCOVERY CONCEPT</span>
          <span>BUILT FOR THE CURIOUS</span>
        </footer>
      </main>

      {accountPreviewOpen && <AccountPreview onClose={() => setAccountPreviewOpen(false)} />}
    </div>
  );
}

export default App;
