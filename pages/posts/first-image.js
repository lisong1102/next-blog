import Image from "next/image";
import Head from "next/head";
import Script from "next/script";
import Alert from "../../components/alert";

export default function FirstImage() {
  return (
    <>
      <Head>
        <title>PPPP</title>
        {/* strategy 控制第三方脚本何时加载。 lazyOnload 的值告诉 Next.js 在浏览器空闲时间懒加载此脚本 */}
        <Script
          src="https://connect.facebook.net/en_US/sdk.js"
          strategy="lazyOnload"
          onLoad={() =>
            console.log(`script loaded correctly, window.FB has been populated`)
          }
        />
      </Head>
      <Image
        src="/images/profile.jpg" // Route of the image file
        height={144} // Desired size with correct aspect ratio
        width={144} // Desired size with correct aspect ratio
        alt="Your Name"
      />
      <Alert type="success">Success message</Alert>
    </>
  );
}
