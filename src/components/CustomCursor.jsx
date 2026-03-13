import { useCursor } from '../hooks/useAnimations';

export default function CustomCursor() {
    const { dotRef, ringRef } = useCursor();

    return (
        <>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={ringRef} className="cursor-ring" />
        </>
    );
}
