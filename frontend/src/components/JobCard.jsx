import React, { useState } from "react";
import { Card, CardContent, Typography, Button, Box, Divider } from "@mui/material";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  const [showFull, setShowFull] = useState(false);

  const toggleShow = () => setShowFull(!showFull);

  const description = job.description || "";
  const requirements = job.requirements || "";

  const getPreview = (text) =>
    showFull ? text : text.slice(0, 80) + (text.length > 80 ? "..." : "");

  return (
    <Card
      sx={{
        mb: 2,
        width: 300,
        height: 380,
        background: "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255, 255, 255, 0.45) 100%)",
        backdropFilter: "blur(35px) saturate(180%)", // Stronger blur + richer colors
        WebkitBackdropFilter: "blur(35px) saturate(180%)",
        border: "1px solid rgba(255, 255, 255, 0.4)",
        borderRadius: "15px",
        // boxShadow: "0 4px 40px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 1,
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
        },
      }}
    >


      <CardContent
        sx={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          {job.title}
        </Typography>
        <Typography variant="subtitle2" color="text.secondary">
          {job.location}
        </Typography>

        {/* Scrollable text area */}
        <Box
          sx={{
            mt: 1,
            flex: 1,
            overflowY: showFull ? "auto" : "hidden",
            pr: 1,
          }}
        >
          {/* Description */}
          <Typography variant="body2" sx={{ mb: 0.5 }}>
            <strong>Description:</strong> {getPreview(description)}
          </Typography>

          {/* Thin centered divider */}
          <Divider
            sx={{
              my: 1,
              width: "80%",
              mx: "auto",
              backgroundColor: "rgba(0,0,0,0.2)",
            }}
          />

          {/* Requirements */}
          <Typography variant="body2">
            <strong>Requirements:</strong> {getPreview(requirements)}
          </Typography>
        </Box>

        {/* More/Less toggle */}
        {(description.length > 80 || requirements.length > 80) && (
          <Typography
            variant="body2"
            sx={{
              color: "#1976d2",
              cursor: "pointer",
              fontWeight: "bold",
              mt: 1,
              textAlign: "right",
            }}
            onClick={toggleShow}
          >
            {showFull ? "Show less" : "more"}
          </Typography>
        )}
      </CardContent>

      {/* Button fixed at bottom */}
      <Box sx={{ p: 1, textAlign: "center" }}>
        <Button
          variant="contained"
          size="small"
          component={Link}
          to={`/jobs/${job._id}`}
          sx={{ width: "100%" }}
        >
          View Details
        </Button>
      </Box>
    </Card>
  );
}
