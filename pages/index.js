import Head from "next/head";
import Layout, { siteTitle } from "../components/layout";
import utilStyles from "../styles/utils.module.css";
import { getSortedPostsData } from "../lib/post";
import Link from "next/link";
import Date from "../components/date";

export default function Home({ postsData }) {
  console.log(postsData, "ppp");
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>[Your Self Introduction]</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{" "}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {postsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}

//getStaticProps是在服务端构建时调用的函数，用于获取静态页面的 props，一般只会调用一次
export async function getStaticProps() {
  const postsData = await getSortedPostsData();
  return {
    props: {
      postsData,
      // revalidate: 60, // 每 60 秒后，下一次请求时会在后台重新生成静态页面(用于偶尔才更新一次的内容)
    },
  };
}

//getStaticPaths是在服务端构建时调用的函数，用于获取静态页面的路径
// export async function getStaticPaths() {
//   const paths = postsData.map((post) => ({
//     params: {
//       id: post.id,
//     },
//   }));
//   return {
//     paths,
//   };
// }
//getServerSideProps是在每次请求时调用的函数，用于获取服务器端的 props
// export async function getServerSideProps({ params }) {
//   const id = params.id;
//   const post = postsData.find((post) => post.id === id);
//   return {
//     props: {
//       post,
//     },
//   };
// }
