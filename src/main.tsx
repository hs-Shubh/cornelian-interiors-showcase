import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";
import "./index.css";

// The same entry builds the pages at build time and takes over in the browser afterwards.
export const createRoot = ViteReactSSG({ routes });
