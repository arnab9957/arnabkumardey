import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

const prettyCode: PrettyCodeOptions = {
  theme: { dark: "github-dark-dimmed", light: "github-light" },
  keepBackground: false,
};

const components = {
  a: (props: React.ComponentProps<"a">) => {
    const external = props.href?.startsWith("http");
    return <a {...props} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} />;
  },
};

/** Server-rendered MDX with GFM, heading ids and Shiki highlighting (dual theme). */
export function MdxContent({ source }: { source: string }) {
  return (
    <div className="prose-site">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCode]],
          },
        }}
      />
    </div>
  );
}
