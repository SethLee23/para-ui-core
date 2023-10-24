export const ltrbContainer = `import Container from "@para-ui/core/Container";

return (
  <>
    <div style={{ height: "500px" }}>
      <Container
        type={"ltrb"}
        top={<div>top</div>}
        left={<div>left</div>}
        right={<div>right</div>}
        bottom={<div>bottom</div>}
        topStyle={{ backgroundColor: "#1E80FF" }}
        leftStyle={{ width: "100px", backgroundColor: "red" }}
        rightStyle={{ height: "100px", backgroundColor: "#86909C" }}
        bottomStyle={{ backgroundColor: "#FFA150" }}
      />
    </div>
  </>
);
`
export const tlrbContainer = `import Container from "@para-ui/core/Container";

return (
  <>
    <div style={{ height: "500px" }}>
      <Container
        type={"tlrb"}
        top={<div>top</div>}
        left={<div>left</div>}
        right={<div>right</div>}
        bottom={<div>bottom</div>}
        topStyle={{ backgroundColor: "#1E80FF" }}
        leftStyle={{ width: "100px", backgroundColor: "red" }}
        rightStyle={{ backgroundColor: "#86909C" }}
        bottomStyle={{ backgroundColor: "#FFA150" }}
      />
    </div>
  </>
);
`
export const tlrContainer = `import Container from "@para-ui/core/Container";

return (
  <>
    <div style={{ height: "500px" }}>
      <Container
        type={"tlr"}
        top={<div>top</div>}
        left={<div>left</div>}
        right={<div>right</div>}
        topStyle={{ backgroundColor: "#1E80FF" }}
        leftStyle={{ width: "100px", backgroundColor: "red" }}
        rightStyle={{ backgroundColor: "#86909C" }}
      />
    </div>
  </>
);
`
export const trbContainer = `import Container from "@para-ui/core/Container";

return (
  <>
    <div style={{ height: "500px" }}>
      <Container
        type={"trb"}
        top={<div>top</div>}
        right={<div>right</div>}
        bottom={<div>bottom</div>}
        topStyle={{ backgroundColor: "#1E80FF" }}
        rightStyle={{ backgroundColor: "#86909C" }}
        bottomStyle={{ backgroundColor: "#FFA150" }}
      />
    </div>
  </>
);
`