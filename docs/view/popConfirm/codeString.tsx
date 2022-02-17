/**
 * @author Hanz
 * @date 2022/2/16 下午6:04
 * @description
 */
export const popConfirmCode = `
import PopConfirm from '@para-ui/core/PopConfirm';
import Button from '@para-ui/core/Button';

const handleOk = () => {
    console.log(':::ok');
};

const handleCancel = () => {
    console.log(':::cancel');
};

<section className={'popConfirm-code'}>
    <div>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'top-start'}
                    type={'warning'}
                    okText={'confirm'}
                    cancelText={'cancel'}
                    trigger={'hover'}
        >
            <Button variant="outlined">top-start</Button>
        </PopConfirm>
        <PopConfirm title={'are you sure to delete this task？'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'top'}
                    type={'success'}
        >
            <Button variant="outlined">top</Button>
        </PopConfirm>
        <PopConfirm content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'top-end'}
                    type={'info'}
        >
            <Button variant="outlined">top-end</Button>
        </PopConfirm>
    </div>
    <div>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'left-start'}
                    type={'error'}
        >
            <Button variant="outlined">left-start</Button>
        </PopConfirm>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'left'}
        >
            <Button variant="outlined">left</Button>
        </PopConfirm>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'left-end'}
        >
            <Button variant="outlined">left-end</Button>
        </PopConfirm>
    </div>
    <div>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'right-start'}
        >
            <Button variant="outlined">right-start</Button>
        </PopConfirm>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'right'}
        >
            <Button variant="outlined">right</Button>
        </PopConfirm>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'right-end'}
        >
            <Button variant="outlined">right-end</Button>
        </PopConfirm>
    </div>
    <div>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'bottom-start'}
        >
            <Button variant="outlined">bottom-start</Button>
        </PopConfirm>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'bottom'}
        >
            <Button variant="outlined">bottom</Button>
        </PopConfirm>
        <PopConfirm title={'are you sure to delete this task？'}
                    content={'Are you sure to delete this task?'}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    placement={'bottom-end'}
        >
            <Button variant="outlined">bottom-end</Button>
        </PopConfirm>
    </div>
</section>
`;

