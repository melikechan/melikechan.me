import katex from "katex";
import "katex/dist/katex.min.css";

interface LatexProps {
  latexString: string;
  displayMode?: boolean;
}

export const Latex = ({ latexString, displayMode = false }: LatexProps) => {
  const html = katex.renderToString(latexString, {
    throwOnError: false,
    displayMode,
  });

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};
