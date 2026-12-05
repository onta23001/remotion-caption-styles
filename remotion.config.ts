import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Render satu frame sekali jalan supaya stabil di mesin kecil.
Config.setConcurrency(1);
