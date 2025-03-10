/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicTransfer = `
import Transfer,{IItemDataProps} from "@para-ui/icons/Transfer";

const mockData: IItemDataProps[] = [];
for (let i = 0; i < 18; i++) {
    mockData.push({
        key: i.toString(),
        name: \`content\${i + 1}\`,
        disabled: i === 1
    });
}

return(
    <>
        <Transfer
            disabled
            data={mockData}
            value={val}
            onChange={(val) => {
                console.log(val)
            }}
        />
    </>
)
`;

export const singleTransfer = `
import Transfer,{IItemDataProps} from "@para-ui/icons/Transfer";

const mockData: IItemDataProps[] = [];
for (let i = 0; i < 4; i++) {
    mockData.push({
        key: i.toString(),
        name: \`content\${i + 1}\`,
        disabled: i === 1
    });
}

return(
    <>
        <Transfer
            data={mockData}
            multiple={false}
            value={val}
            onChange={(val) => {
                console.log(val)
            }}
        />
    </>
)
`;

export const colorTransfer = `
import Transfer,{IItemDataProps} from "@para-ui/icons/Transfer";

const mockData: IItemDataProps[] = [];
for (let i = 0; i < 5; i++) {
    mockData.push({
        key: i.toString(),
        name: \`content\${i + 1}\`,
        tagColor: \`rgb(\${Math.floor(Math.random() * 256)},\${Math.floor(Math.random() * 256)},\${Math.floor(Math.random() * 256)})\`,
    });
}

return(
    <>
        <Transfer
            data={mockData}
            value={val}
            onChange={(val) => {
                console.log(val)
            }}
        />
    </>
)
`;


export const helpTransfer = `
import Transfer,{IItemDataProps} from "@para-ui/icons/Transfer";
import Help from "@para-ui/icons/Help";

const mockData: IItemDataProps[] = [];
for (let i = 0; i < 5; i++) {
    mockData.push({
        key: i.toString(),
        name: \`content\${i + 1}\`,
        tagColor: \`rgb(\${Math.floor(Math.random() * 256)},\${Math.floor(Math.random() * 256)},\${Math.floor(Math.random() * 256)})\`,
    });
}


return(
    <>
        <Transfer
            data={mockData}
            value={val}
            rightIcon={(item: IItemDataProps) => {
                return (
                    <Popover
                        content={(
                            <div style={{width: '60px', height: '60px'}}></div>
                        )}
                        placement={'bottomLeft'}
                        trigger={"hover"}
                        getPopupContainer={() => document.body}
                    >
                        <span className="help-box" onClick={(e: any) => {
                            e.stopPropagation()
                        }}>
                            <Help />
                        </span>
                    </Popover>
                )
            }}
            onChange={(val) => {
                console.log(val)
            }}
        />
    </>
)


// .help-box {
//     width: 24px;
//     height: 24px;
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     border-radius: 2px;

//     svg {
//       color: rgba(46, 55, 67, 0.7);
//     }

//     &:hover {
//       background: rgba(54, 102, 214, 0.05);

//       svg {
//         color: rgba(54, 102, 214, 1);
//       }
//     }
//   }
`;

