import { strapi } from "@strapi/client";

export const strapiClient = strapi({
    baseURL: 'https://cms.parleyai.net/api',
    auth: "d5d2bf856b3be6c2c4bf51b0f216a57bd126084a2536a2581d4a7340cc06759f6e0057efbddbca0689069f1c425b3d5c560c8be696c932f8b09bd841b86adb0460d31a6da127dfd01aac40aecd165f6deba32f1ec433b14909fc0e4950e5739ccadd6cec7ab52d78709e59f8da7ad4709166061a3478157c92cef485d5d86477"
})