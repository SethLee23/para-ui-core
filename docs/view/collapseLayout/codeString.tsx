export const LeltDemo = `
import CollapseLayout from '@para-ui/core/CollapseLayout';

return(
    <>
        <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>

        <CollapseLayout
                zoomLength={300}
                spacing={0}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%', borderRight: '1px solid rgba(171, 176, 185, 0.40)'}}>
                        展开收缩容器
                    </div>
                }
            />
        </div>
    </>
)`
export const RightDemo = `
import CollapseLayout from '@para-ui/core/CollapseLayout';
return(
    <>
        <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>

        <CollapseLayout
                zoomLength={300}
                spacing={0}
                type={'right'}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%', borderLeft: '1px solid rgba(171, 176, 185, 0.40)'}}>
                        展开收缩容器
                    </div>
                }
            />
        </div>
    </>
)`
export const TopDemo = `
import CollapseLayout from '@para-ui/core/CollapseLayout';
return(
    <>
        <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>

        <CollapseLayout
                zoomLength={300}
                spacing={0}
                type={'top'}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%', borderBottom: '1px solid rgba(171, 176, 185, 0.40)'}}>
                        展开收缩容器
                    </div>
                }
            />
        </div>
    </>
)`
export const BottomDemo = `
import CollapseLayout from '@para-ui/core/CollapseLayout';
return(
    <>
        <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>
        <CollapseLayout
                zoomLength={300}
                spacing={0}
                type={'bottom'}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%', borderTop: '1px solid rgba(171, 176, 185, 0.40)'}}>
                        展开收缩容器
                    </div>
                }
            />
        </div>
    </>
)`