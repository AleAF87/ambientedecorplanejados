const cloudinaryConfig = {
    cloudName: "dhtdnsxpx",
    uploadPreset: "anexos_orcamentos",
    apiKey: "661525988294927",
    apiSecret: "6hpyXtgRZJWFL_gjxfgfLgHQpbE",
    folder: "anexos"
};

export function getOptimizedImageUrl(publicId, options = {}) {
    const { width, height, crop = "fill", quality = "auto" } = options;
    let url = `https://res.cloudinary.com/${cloudinaryConfig.cloudName}/image/upload/`;

    if (width || height) {
        url += `c_${crop},`;
        if (width) url += `w_${width},`;
        if (height) url += `h_${height},`;
    }

    url += `q_${quality}/v1/${publicId}`;
    return url;
}

export default cloudinaryConfig;
