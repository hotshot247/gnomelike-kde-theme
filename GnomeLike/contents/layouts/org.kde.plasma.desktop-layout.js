var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
            ],
            "config": {
                "/": {
                    "ItemGeometries-1920x1080": "",
                    "ItemGeometriesHorizontal": "",
                    "formfactor": "0",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                },
                "/ConfigDialog": {
                    "DialogHeight": "630",
                    "DialogWidth": "810"
                },
                "/Wallpaper/org.kde.image/General": {
                    "Image": "file:///home/blackhatter/Pictures/Wallpaper/Cyberpunk 2077/wp6195787-1324292626.jpg",
                    "SlidePaths": "/usr/share/wallpapers/"
                }
            },
            "wallpaperPlugin": "org.kde.image"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "512",
                            "popupWidth": "654"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "favoritesPortedToKAstats": "true",
                            "firstRun": "false",
                            "tiles": "[{\"metadata\":{\"name\":\"Dolphin\",\"icon\":\"org.kde.dolphin\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#000000\",\"actionType\":0,\"action\":\"org.kde.dolphin.desktop\",\"backColor\":\"#000000\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":0,\"row\":0},{\"metadata\":{\"name\":\"Discover\",\"icon\":\"plasmadiscover\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#000000\",\"actionType\":0,\"action\":\"org.kde.discover.desktop\",\"backColor\":\"#000000\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":2,\"row\":0},{\"metadata\":{\"name\":\"KWrite\",\"icon\":\"kwrite\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#000000\",\"actionType\":0,\"action\":\"org.kde.kwrite.desktop\",\"backColor\":\"#000000\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":4,\"row\":0},{\"metadata\":{\"name\":\"Gwenview\",\"icon\":\"org.kde.gwenview\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#000000\",\"actionType\":0,\"action\":\"org.kde.gwenview.desktop\",\"backColor\":\"#000000\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":6,\"row\":0}]"
                        }
                    },
                    "plugin": "org.kde.plasma.kickoff"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "launchers": "applications:systemsettings.desktop,applications:org.kde.discover.desktop,preferred://browser,preferred://filemanager,applications:terminology.desktop,applications:android-studio.desktop,applications:menu.kando.Kando.desktop"
                        }
                    },
                    "plugin": "org.kde.plasma.icontasks"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.showdesktop"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "3",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "height": 3.3333333333333335,
            "hiding": "autohide",
            "lengthMode": "fit",
            "location": "left",
            "maximumLength": 60,
            "minimumLength": 60,
            "offset": 0,
            "opacity": "adaptive"
        },
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/general": {
                            "type": "0"
                        }
                    },
                    "plugin": "org.dhruv8sh.kara"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "containmentType": "Plasma",
                            "lengthType": "Expanding"
                        }
                    },
                    "plugin": "org.kde.latte.spacer"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "400",
                            "popupWidth": "560"
                        },
                        "/Appearance": {
                            "dateFormat": "longDate",
                            "use24hFormat": "0"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma.digitalclock"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "containmentType": "Plasma",
                            "lengthType": "Expanding"
                        }
                    },
                    "plugin": "org.kde.latte.spacer"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.systemtray"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "containmentType": "Plasma",
                            "lengthPixels": "8"
                        }
                    },
                    "plugin": "org.kde.latte.spacer"
                },
                {
                    "config": {
                        "/General": {
                            "actionsOrder": "lockScreen,switchUser,requestShutDown,requestReboot,requestLogout,requestLogoutScreen,suspendToRam,suspendToDisk"
                        }
                    },
                    "plugin": "org.kde.plasma.lock_logout"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "height": 2.2222222222222223,
            "hiding": "normal",
            "lengthMode": "fill",
            "location": "top",
            "maximumLength": 106.66666666666667,
            "minimumLength": 106.66666666666667,
            "offset": 0,
            "opacity": "adaptive"
        }
    ],
    "serializationFormatVersion": "1"
}
;

plasma.loadSerializedLayout(layout);
