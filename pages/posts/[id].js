import Layout from "../../components/layout";
import { getAllPostIds, getPostData } from "../../lib/post";
import Head from "next/head";
import Date from "../../components/date";
import utilStyles from "../../styles/utils.module.css";

export default function Post({ postData }) {
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <article>
        <h1 className={utilStyles.headingXl}>{postData.title}</h1>
        <div className={utilStyles.lightText}>
          <Date dateString={postData.date} />
        </div>
        <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </article>
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.id);
  return {
    props: {
      postData,
    },
  };
}

export async function getStaticPaths() {
  // getAllPostIds() 返回所有需要预渲染的动态路由路径
  // paths 格式: [{ params: { id: '1' } }, { params: { id: '2' } }]
  const paths = getAllPostIds();

  // fallback: false 表示只预渲染 paths 中列出的页面
  // 访问不在 paths 中的路径会返回 404
  // 如果设为 true 或 'blocking'，则按需动态生成未列出的路径
  return {
    paths,
    fallback: false,
  };
}
