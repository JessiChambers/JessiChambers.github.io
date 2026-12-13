export function Sandbox() {
    return (
        <div className="jc-sandbox" data-prism>
            <div style={{display: "flex", alignContent: "center", gap: "0.5em"}}>
                <input id="is-text" type="checkbox" style={{margin: "auto 0"}}/>
                <label htmlFor="is-text" style={{marginBottom: "3px"}}>Text Appearance</label>
            </div>

            <div className="row">
                <button className="btn-Primary-Air" data-prism>Primary</button>
                <button className="btn-Info-Air">Info</button>
                <button className="btn-Success-Air">Success</button>
                <button className="btn-Warning-Air">Warning</button>
                <button className="btn-Danger-Air">Danger</button>
                <button className="btn-Royal-Air">Royal</button>
                <button className="btn-Neutral-Air" data-prism>Neutral</button>
            </div>

            <div className="row">
                <button className="btn-Primary-pale">Primary</button>
                <button className="btn-Info-pale">Info</button>
                <button className="btn-Success-pale">Success</button>
                <button className="btn-Warning-pale">Warning</button>
                <button className="btn-Danger-pale">Danger</button>
                <button className="btn-Royal-pale">Royal</button>
                <button className="btn-Neutral-pale">Neutral</button>
            </div>
            
            <div className="row">
                <button className="btn-Primary-lt">Primary</button>
                <button className="btn-Info-lt">Info</button>
                <button className="btn-Success-lt">Success</button>
                <button className="btn-Warning-lt">Warning</button>
                <button className="btn-Danger-lt">Danger</button>
                <button className="btn-Royal-lt">Royal</button>
                <button className="btn-Neutral-lt">Neutral</button>
            </div>
            
            <div className="row">
                <button className="btn-Primary" data-prism>Primary</button>
                <button className="btn-Info">Info</button>
                <button className="btn-Success">Success</button>
                <button className="btn-Warning">Warning</button>
                <button className="btn-Danger">Danger</button>
                <button className="btn-Royal">Royal</button>
                <button className="btn-Neutral">Neutral</button>
            </div>
            
            <div className="row">
                <button className="btn-Primary-dk">Primary</button>
                <button className="btn-Info-dk">Info</button>
                <button className="btn-Success-dk">Success</button>
                <button className="btn-Warning-dk">Warning</button>
                <button className="btn-Danger-dk">Danger</button>
                <button className="btn-Royal-dk">Royal</button>
                <button className="btn-Neutral-dk">Neutral</button>
            </div>

            <div className="row">
                <button className="btn-Primary-deep">Primary</button>
                <button className="btn-Info-deep">Info</button>
                <button className="btn-Success-deep">Success</button>
                <button className="btn-Warning-deep">Warning</button>
                <button className="btn-Danger-deep">Danger</button>
                <button className="btn-Royal-deep">Royal</button>
                <button className="btn-Neutral-deep">Neutral</button>
            </div>
            
            <div className="row">
                <button className="btn-Primary-ink">Primary</button>
                <button className="btn-Info-ink">Info</button>
                <button className="btn-Success-ink">Success</button>
                <button className="btn-Warning-ink">Warning</button>
                <button className="btn-Danger-ink">Danger</button>
                <button className="btn-Royal-ink">Royal</button>
                <button className="btn-Neutral-ink">Neutral</button>
            </div>
        </div>
    )
}