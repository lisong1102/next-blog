import styles from "../styles/alert.module.css";
import { clsx } from "clsx";

export default function Alert({ children, type }) {
  // clsx 是一个 JavaScript 工具库 ，专门用于 动态构建 CSS 类名字符串
  return (
    <div
      className={clsx({
        [styles.success]: type === "success",
        [styles.error]: type === "error",
      })}
    >
      ``
      {children}
    </div>
  );
}
