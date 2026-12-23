import styles from "../../css/monthly-blog.module.scss";

function MonthlyBlog(props) {
  return (
    <a
      href={`/blog/aaret-i-haven/${props.slug}`}
      class={`wobble-round ${styles["monthly-blog"]}`}
      style={{
        "--backgroundColorBoxLight": props.backgroundColor,
        "--colorBoxLight": `color-mix(in srgb, ${props.color} 75%, black)`,
      }}
    >
      <h1>{props.title}</h1>
      <p>{props.desc}</p>
      <span>Læs mere</span>
    </a>
  );
}

export default MonthlyBlog;
