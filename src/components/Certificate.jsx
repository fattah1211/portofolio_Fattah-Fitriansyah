import React, { useState } from "react"
import { Modal, IconButton, Box, Backdrop, Typography } from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"
import SchoolIcon from '@mui/icons-material/School'
import FullscreenIcon from '@mui/icons-material/Fullscreen'
import TiltCard from "./TiltCard"

const Certificate = ({ ImgSertif, Title, Issuer }) => {
    const [open, setOpen] = useState(false)
    const assetUrl = ImgSertif || ""
    const isPdf = assetUrl.toLowerCase().endsWith(".pdf")

    const handleOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)

    return (
        <Box component="div" sx={{ width: "100%" }}>
            <TiltCard maxTilt={6} glareRounded="rounded-[10px]">
            <Box
                sx={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: 2.5,
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                        borderColor: "rgba(168, 85, 247, 0.45)",
                        boxShadow: "0 14px 28px rgba(99, 102, 241, 0.22)",
                        "& .certificate-image": {
                            transform: "scale(1.03)",
                            filter: "contrast(1.06) brightness(0.8) saturate(1.05)",
                        },
                        "& .certificate-overlay": {
                            opacity: 1,
                        },
                    },
                }}>
                <Box
                    sx={{
                        position: "relative",
                        overflow: "hidden",
                    }}>
                    {isPdf ? (
                        <Box
                            component="a"
                            href={assetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                textDecoration: "none",
                                color: "inherit",
                                minHeight: 240,
                                p: 4,
                                background: "linear-gradient(135deg, rgba(71, 85, 105, 0.95), rgba(15, 23, 42, 0.95))",
                                position: "relative",
                                borderRadius: 2,
                                overflow: "hidden",
                                cursor: "pointer",
                                "&:hover": {
                                    transform: "scale(1.01)",
                                },
                            }}>
                            <Box sx={{ textAlign: "center", zIndex: 2 }}>
                                <SchoolIcon sx={{ fontSize: 56, mb: 1, color: "#f59e0b" }} />
                                <Typography variant="h6" sx={{ fontWeight: 700, color: "white", mb: 1 }}>
                                    {Title || "Sertifikat PDF"}
                                </Typography>
                                <Typography variant="body2" sx={{ color: "#cbd5e1" }}>
                                    Klik untuk membuka di tab baru
                                </Typography>
                            </Box>
                        </Box>
                    ) : (
                        <Box
                            onClick={handleOpen}
                            sx={{
                                position: "relative",
                                cursor: "pointer",
                            }}
                        >
                            <img
                                className="certificate-image"
                                src={assetUrl}
                                alt={Title || "Sertifikat"}
                                style={{
                                    width: "100%",
                                    height: "auto",
                                    display: "block",
                                    objectFit: "cover",
                                    filter: "contrast(1.06) brightness(0.95) saturate(1.05)",
                                    transition: "transform 0.4s ease, filter 0.3s ease",
                                    aspectRatio: "16/11.5",
                                }}
                            />
                            <Box
                                className="certificate-overlay"
                                sx={{
                                    position: "absolute",
                                    inset: 0,
                                    opacity: 0,
                                    transition: "opacity 0.3s ease",
                                    background:
                                        "linear-gradient(to top, rgba(3, 0, 20, 0.92) 0%, rgba(3, 0, 20, 0.35) 55%, rgba(3, 0, 20, 0.15) 100%)",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    p: 2,
                                    pointerEvents: "none",
                                }}
                            >
                                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                                    <Box
                                        sx={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 0.5,
                                            px: 1.25,
                                            py: 0.5,
                                            borderRadius: 999,
                                            bgcolor: "rgba(99, 102, 241, 0.85)",
                                            color: "#fff",
                                            fontSize: "0.75rem",
                                            fontWeight: 600,
                                        }}
                                    >
                                        <FullscreenIcon sx={{ fontSize: 16 }} />
                                        Lihat
                                    </Box>
                                </Box>
                                {(Title || Issuer) && (
                                    <Box>
                                        {Title && (
                                            <Typography
                                                sx={{
                                                    color: "#ffffff",
                                                    fontWeight: 700,
                                                    fontSize: "0.9rem",
                                                    lineHeight: 1.3,
                                                }}
                                            >
                                                {Title}
                                            </Typography>
                                        )}
                                        {Issuer && (
                                            <Typography
                                                sx={{
                                                    color: "#cbd5e1",
                                                    fontSize: "0.75rem",
                                                    mt: 0.25,
                                                }}
                                            >
                                                {Issuer}
                                            </Typography>
                                        )}
                                    </Box>
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>
            </Box>
            </TiltCard>

            {!isPdf && (
                <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                    BackdropComponent={Backdrop}
                    BackdropProps={{
                        timeout: 300,
                        sx: {
                            backgroundColor: "rgba(0, 0, 0, 0.9)",
                            backdropFilter: "blur(5px)",
                        },
                    }}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: 0,
                        padding: 2,
                        "& .MuiBackdrop-root": {
                            backgroundColor: "rgba(0,0,0,0.9)",
                        },
                    }}>
                    <Box
                        sx={{
                            position: "relative",
                            width: "auto",
                            maxWidth: "90vw",
                            maxHeight: "92vh",
                            m: 0,
                            p: 0,
                            outline: "none",
                            "&:focus": { outline: "none" },
                        }}>
                        <IconButton
                            onClick={handleClose}
                            aria-label="Tutup tampilan sertifikat"
                            sx={{
                                position: "absolute",
                                right: 12,
                                top: 12,
                                color: "white",
                                bgcolor: "rgba(0,0,0,0.65)",
                                zIndex: 2,
                                padding: 1,
                                "&:hover": {
                                    bgcolor: "rgba(0,0,0,0.85)",
                                    transform: "scale(1.1)",
                                },
                            }}
                            size="large">
                            <CloseIcon sx={{ fontSize: 24 }} />
                        </IconButton>
                        <img
                            src={assetUrl}
                            alt={Title || "Tampilan Penuh Sertifikat"}
                            style={{
                                display: "block",
                                maxWidth: "100%",
                                maxHeight: "82vh",
                                margin: "0 auto",
                                objectFit: "contain",
                                borderRadius: "12px",
                            }}
                        />
                        {(Title || Issuer) && (
                            <Box sx={{ textAlign: "center", mt: 1.5 }}>
                                {Title && (
                                    <Typography sx={{ color: "#ffffff", fontWeight: 600, fontSize: "1rem" }}>
                                        {Title}
                                    </Typography>
                                )}
                                {Issuer && (
                                    <Typography sx={{ color: "#94a3b8", fontSize: "0.85rem" }}>
                                        {Issuer}
                                    </Typography>
                                )}
                            </Box>
                        )}
                    </Box>
                </Modal>
            )}
        </Box>
    )
}

export default Certificate
