export const basicHelp = `import Help from "@para-ui/core/Help";

return (
  <>
    <Help title={"帮助提示"} />
  </>
);
`
export const helpNotArrow = `import Help from "@para-ui/core/Help";

return (
  <>
    <Help title={"帮助提示"} arrow={false} placement={"top"} />
  </>
);
`
export const helpPlacement = `import Help from "@para-ui/core/Help";

return (
  <>
    <Help title={"帮助提示"} placement={"right"} />
  </>
);
`
export const anchorHelp = `import Help from "@para-ui/core/Help";
import FeiShu from "@para-ui/icons/FeiShu";

return (
  <>
    <Help title={"帮助提示"} placement={"right"}>
      <FeiShu />
    </Help>
  </>
);
`