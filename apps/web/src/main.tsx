import { createRoot } from "react-dom/client";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

createRoot(document.getElementById("root")!).render(
  <MantineProvider>
    <Notifications />
    <RouterProvider router={router} />
  </MantineProvider>,
);
