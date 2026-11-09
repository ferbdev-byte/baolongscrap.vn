import "zmp-ui/zaui.css";
import "@/css/tailwind.scss";
import "@/css/app.scss";

import { createRoot } from "react-dom/client";
import Layout from "@/components/layout";
import appConfig from "../app-config.json";

if (!window.APP_CONFIG) {
  window.APP_CONFIG = appConfig as any;
}

createRoot(document.getElementById("app")!).render(<Layout />);
