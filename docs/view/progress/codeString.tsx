export const progressNomal = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress percent={30} />
    <Progress percent={50} status="active" />
    <Progress percent={70} status="exception" />
    <Progress percent={100} />
    <Progress percent={50} showInfo={false} />
  </>
);
`
export const progressCircle = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress type="circle" percent={75} />
    <Progress type="circle" percent={70} status="exception" />
    <Progress type="circle" percent={100} />
  </>
);
`
export const progressDashboard = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress type="dashboard" percent={75} />
    <Progress type="dashboard" percent={75} gapDegree={30} />
  </>
);
`
export const progressFormat = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress
      type="circle"
      percent={75}
      format={(percent) => percent + "days"}
    />

    <Progress type="circle" percent={100} format={() => "Done"} />
  </>
);
`
export const progressLinecap = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress strokeLinecap="square" percent={75} />
    <Progress strokeLinecap="square" type="circle" percent={75} />
    <Progress strokeLinecap="square" type="dashboard" percent={75} />
  </>
);
`
export const progressDivided = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress strokeLinecap="square" percent={75} />
    <Progress strokeLinecap="square" type="circle" percent={75} />
    <Progress strokeLinecap="square" type="dashboard" percent={75} />
  </>
);
`
export const progressGradient = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress
      strokeColor={{
        "0%": "#108ee9",
        "100%": "#87d068",
      }}
      percent={99.9}
    />
    <Progress
      strokeColor={{
        from: "#108ee9",
        to: "#87d068",
      }}
      percent={99.9}
      status="active"
    />
    <Progress
      type="circle"
      strokeColor={{
        "0%": "#108ee9",
        "100%": "#87d068",
      }}
      percent={90}
    />
    <Progress
      type="circle"
      strokeColor={[
        "#87d068",
        {
          "100%": "#108ee9",
          "0%": "#87d068",
        },
      ]}
      percent={[65, 100]}
    />
  </>
);
`
export const progressSteps = `import { Progress } from "@para-ui/core/Progress";

return (
  <>
    <Progress percent={50} steps={3} />
    <br />
    <Progress percent={30} steps={5} />
    <br />
    <Progress percent={100} steps={5} strokeColor="#52c41a" />
  </>
);
`