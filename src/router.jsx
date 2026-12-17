import { createBrowserRouter } from "react-router";
import RootLayout from "@/components/RootLayout";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        index: true,
        lazy: async () => {
          const { default: Component } = await import("@/pages/index");
          return { Component };
        },
      },
      {
        path: "login",
        lazy: async () => {
          const { default: Component } = await import("@/pages/login");
          return { Component };
        },
      },
      {
        path: "signup",
        lazy: async () => {
          const { default: Component } = await import("@/pages/signup");
          return { Component };
        },
      },
      {
        path: "logout",
        lazy: async () => {
          const { default: Component } = await import("@/pages/logout");
          return { Component };
        },
      },
      {
        path: "profile",
        lazy: async () => {
          const { default: Component } = await import("@/pages/profile");
          return { Component };
        },
      },
      {
        path: "search",
        lazy: async () => {
          const { default: Component } = await import("@/pages/search");
          return { Component };
        },
      },
      {
        path: "search/:slug",
        lazy: async () => {
          const { default: Component } = await import("@/pages/search-slug");
          return { Component };
        },
      },
      {
        path: "upload",
        lazy: async () => {
          const { default: Component } = await import("@/pages/upload");
          return { Component };
        },
      },
      {
        path: "*",
        lazy: async () => {
          const { default: Component } = await import("@/pages/404");
          return { Component };
        },
      },
    ],
  },
]);
