import type { AppProps } from "next/app";
import "../src/app/components/MainPage.css";

const App = ({ Component, pageProps }: AppProps) => <Component {...pageProps} />;

export default App;