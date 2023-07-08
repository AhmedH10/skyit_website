import useMediaQuery from "@restart/hooks/useMediaQuery";

function IsMobileDevice() {
    return useMediaQuery(`(max-width: 768px)`);
}

export default IsMobileDevice;
