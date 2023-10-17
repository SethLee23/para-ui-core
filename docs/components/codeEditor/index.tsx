import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import Editor from "@monaco-editor/react";
import { withSandbox } from "./utils/sandbox";
import { compileWithSucrase, renderWithDependency } from "./utils";
import "./index.scss";

interface CodeEditorProps {
  code: string;
  title: string;
  description: string;
  components?: Record<string, any>;
}

const CodeEditor = (props: CodeEditorProps) => {
  const { code, title, description, components } = props;
  const [renderCode, setRenderCode] = React.useState(code);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current&&code) {
      const el = ref.current;
      const sandbox = withSandbox({ React, console, alert, ...components });
      const compiledCode = compileWithSucrase("<div>" + renderCode + "</div>");
      const Component = renderWithDependency(
        compiledCode!,
        sandbox
      ) as JSX.Element;
      ReactDOM.render(Component, el);
    }
  }, [renderCode]);

  return (
    <div className="code-editor-box">
      <div className={`live-editor`}>
        <Editor
          height="20vh"
          defaultLanguage="javascript"
          defaultValue={code}
          onChange={(value) => {
            setRenderCode(value!);
          }}
        />
      </div>
      <div className="code-editor-preview" ref={ref}></div>
    </div>
  );
};

export default CodeEditor;
