import React, { useState, useCallback, useRef, useImperativeHandle, forwardRef, memo, MutableRefObject } from 'react';
import type { Dispatch, SetStateAction, ForwardedRef } from 'react';
import type { Point, Size, Area } from 'react-easy-crop/types';
import Cropper from 'react-easy-crop';
import PlusCircle from "@para-ui/icons/PlusCircle";
import MinusCircle from "@para-ui/icons/MinusCircle";
import TurnRight from "@para-ui/icons/TurnRight";
import TurnLeft from "@para-ui/icons/TurnLeft";
import type { ImgCropProps } from './interface';
import {
    PREFIX,
    INIT_ZOOM,
    ZOOM_STEP,
    INIT_ROTATE,
    ROTATE_STEP,
    MIN_ROTATE,
    MAX_ROTATE,
    DEFAULT_ZOOM_MARKS, DEFAULT_ROTATE_MARKS
} from './constants';
import Button from "../../Button";
import Slider from '../../Slider';
import {ImgCropMark} from "./interface";
import {SliderMarks} from "../../Slider/interface";

export type EasyCropHandle = {
    rotateVal: number;
    setZoomVal: Dispatch<SetStateAction<number>>;
    setRotateVal: Dispatch<SetStateAction<number>>;
    cropPixelsRef: MutableRefObject<Area>;
};

interface EasyCropProps
    extends Required<
        Pick<
            ImgCropProps,
            'aspect' | 'shape' | 'grid' | 'zoom' | 'rotate' | 'minZoom' | 'maxZoom' | 'cropperProps' | 'fixedCropSize' | 'zoomMarks' | 'zoomTipFormatter' | 'rotateMarks' | 'rotateTipFormatter'
        >
    > {
    cropperRef: ForwardedRef<Cropper>;
    image: string;
}

const EasyCrop = forwardRef<EasyCropHandle, EasyCropProps>((props, ref) => {
    const { cropperRef, image, aspect, shape, grid, zoom, rotate, minZoom, maxZoom, fixedCropSize, cropperProps, zoomMarks, rotateMarks, rotateTipFormatter, zoomTipFormatter} =
        props;

    const [crop, onCropChange] = useState<Point>({ x: 0, y: 0 }); //裁剪变化
    const [cropSize, setCropSize] = useState<Size>({ width: 0, height: 0 }); //裁剪大小
    const [zoomVal, setZoomVal] = useState(INIT_ZOOM); //缩放值
    const [rotateVal, setRotateVal] = useState(INIT_ROTATE); //旋转值
    const cropPixelsRef = useRef<Area>({ width: 0, height: 0, x: 0, y: 0 }); //裁剪区域

    //media 加载完成回调
    const onMediaLoaded = useCallback(
        mediaSize => {
            if (fixedCropSize) return;
            const { width, height } = mediaSize;
            const ratioWidth = height * aspect;
            if (width > ratioWidth) {
                setCropSize({ width: ratioWidth, height });
            } else {
                setCropSize({ width, height: width / aspect });
            }
        },
        [aspect]
    );

    //裁剪完成回调
    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        cropPixelsRef.current = croppedAreaPixels;
    }, []);

    const genMarks = (marks: ImgCropMark, defaultMarks: SliderMarks): SliderMarks | undefined => {
        if(marks === false || marks === undefined) return
        if(marks === true) return defaultMarks
        return marks as SliderMarks
    }

    //ref 暴露方法
    useImperativeHandle(
        ref,
        () => ({
            rotateVal,
            setZoomVal,
            setRotateVal,
            cropPixelsRef
        }),
        [rotateVal]
    );

    return (
        <>
            <Cropper
                {...cropperProps}
                ref={cropperRef}
                image={image}
                crop={crop}
                cropSize={!fixedCropSize ? cropSize : fixedCropSize}
                onCropChange={onCropChange}
                aspect={aspect}
                cropShape={shape}
                showGrid={grid}
                zoomWithScroll={zoom}
                zoom={zoomVal}
                rotation={rotateVal}
                onZoomChange={setZoomVal}
                onRotationChange={setRotateVal}
                minZoom={minZoom}
                maxZoom={maxZoom}
                onMediaLoaded={onMediaLoaded}
                onCropComplete={onCropComplete}
                classes={{ containerClassName: `${PREFIX}-container`, mediaClassName: `${PREFIX}-media`, cropAreaClassName: `${PREFIX}-crop` }}
            />
            {zoom && (
                <section className={`${PREFIX}-control ${PREFIX}-control-zoom`}>
                    <Slider
                        marks={genMarks(zoomMarks, DEFAULT_ZOOM_MARKS)}
                        prefix={
                            <Button.IconButton
                                disabled={zoomVal - ZOOM_STEP < minZoom}
                                variant={'text'}
                                onClick={() => setZoomVal(zoomVal - ZOOM_STEP)}
                            >
                                <MinusCircle/>
                            </Button.IconButton>
                        }
                        suffix={
                            <Button.IconButton
                                variant={'text'}
                                onClick={() => setZoomVal(zoomVal + ZOOM_STEP)}
                                disabled={zoomVal + ZOOM_STEP > maxZoom}
                            >
                                <PlusCircle/>
                            </Button.IconButton>
                        }
                        min={minZoom}
                        max={maxZoom}
                        step={ZOOM_STEP}
                        value={zoomVal}
                        onChange={setZoomVal}
                        tipFormatter={zoomTipFormatter}
                    />
                </section>
            )}
            {rotate && (
                <section className={`${PREFIX}-control ${PREFIX}-control-rotate`}>
                    <Slider
                        marks={genMarks(rotateMarks, DEFAULT_ROTATE_MARKS)}
                        min={MIN_ROTATE}
                        max={MAX_ROTATE}
                        step={ROTATE_STEP}
                        value={rotateVal}
                        onChange={setRotateVal}
                        tipFormatter={rotateTipFormatter}
                        prefix={
                            <Button.IconButton
                                variant={'text'}
                                onClick={() => setRotateVal(rotateVal - ROTATE_STEP)}
                                disabled={rotateVal === MIN_ROTATE}
                            >
                                <TurnLeft/>
                            </Button.IconButton>
                        }
                        suffix={
                            <Button.IconButton
                                variant={'text'}
                                onClick={() => setRotateVal(rotateVal + ROTATE_STEP)}
                                disabled={rotateVal === MAX_ROTATE}
                            >
                                <TurnRight/>
                            </Button.IconButton>
                        }
                    />
                </section>
            )}
        </>
    );
});

export default memo(EasyCrop);
