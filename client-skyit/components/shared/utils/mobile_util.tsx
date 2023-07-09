import useMediaQuery from "@restart/hooks/useMediaQuery";

function IsMobileDevice() {
    return useMediaQuery(`(max-aspect-ratio: 1/1)`);
}

export default IsMobileDevice;
