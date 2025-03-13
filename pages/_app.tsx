import { Layout } from "@/components";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import localFont from "next/font/local";
import { Montserrat } from "next/font/google";
import { cn } from "@/helpers";
import { appWithTranslation } from "next-i18next";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContextProvider } from "@/contexts";
import { ToastContainer } from "react-toastify";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-montserrat",
});

const helvetica = localFont({
  src: [
    {
      path: "../public/fonts/helvetica-medium.ttf",
      weight: "700",
    },
    {
      path: "../public/fonts/helvetica-light.ttf",
      weight: "400",
    },
  ],
  variable: "--font-helvetica",
});

function App({ Component, pageProps }: AppProps) {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <Layout className={cn(montserrat.variable, helvetica.className)}>
          <Component {...pageProps} />
          <ToastContainer
            closeButton={false}
            toastClassName={
              "bg-[#BADBCC] text-[#0F5132] top-10 right-5 w-[90%] md:w-fit rounded-md"
            }
          />
        </Layout>
      </AuthContextProvider>
    </QueryClientProvider>
  );
}

export default appWithTranslation(App);
