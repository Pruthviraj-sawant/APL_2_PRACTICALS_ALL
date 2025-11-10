import './App.css';
import styles from './App.module.css';
function App() {
const inlineRowStyle = {
backgroundColor: '#ff5e5e',
color: '#a00000'
};
return (
<div className="demo-container">
{/* Inline CSS */}
<div className="demo-row" style={inlineRowStyle}>
<h2>Inline CSS (Red)</h2>
<p>This row uses inline styles for its coloring.</p>
</div>
{/* External CSS */}
<div className="demo-row external-style">
<h2>External CSS (Yellow / Blue Text)</h2>
<p>This row is styled using a regular external stylesheet class.</p>
</div>
{/* CSS Module */}
<div className="demo-row" style={{ backgroundColor: styles.moduleRow }}>
<h2>CSS Module (Green)</h2>
<p>This row gets its color styles from a CSS Module class.</p>
</div>
</div>
);
}
export default App;