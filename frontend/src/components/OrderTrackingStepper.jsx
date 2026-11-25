
import {
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  Box,
  Typography,
} from "@mui/material";

import { styled } from "@mui/material/styles";

import {
  faCheck,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Professional Connector Line
const GoldConnector = styled(StepConnector)(() => ({
  "&.MuiStepConnector-alternativeLabel": {
    top: 26,
    left: "calc(-50% + 26px)",
    right: "calc(50% + 26px)",
  },

  "& .MuiStepConnector-line": {
    borderColor: "#E5E7EB",
    borderTopWidth: 7,
    borderRadius: 10,
    transition: "all 0.4s ease",
  },

  "&.Mui-completed .MuiStepConnector-line": {
    borderColor: "#A7E5C1",
  },
}));

// Order Steps
const steps = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
];

const OrderTrackingStepper = ({ status }) => {
  const activeStep = steps.findIndex(
    (step) => step === status
  );

  const isDelivered = status === "Delivered";

  // Cancelled Order
  if (status === "Cancelled") {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          border: "1px solid #FECDD3",
          backgroundColor: "#FFF1F2",
          borderRadius: 3,
          padding: 2.5,
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            minWidth: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            backgroundColor: "#FFE4E6",
            color: "#E11D48",
          }}
        >
          <FontAwesomeIcon
            icon={faXmark}
            style={{ fontSize: 22 }}
          />
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              color: "#BE123C",
            }}
          >
            Order Cancelled
          </Typography>

          <Typography
            sx={{
              mt: 0.5,
              fontSize: 13,
              color: "#E11D48",
            }}
          >
            This order has been cancelled successfully.
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        overflowX: "auto",
        border: "1px solid #BDEFF2",
        backgroundColor: "#F4FEFE",
        borderRadius: 3,
        px: { xs: 2, sm: 4 },
        py: 4,
        boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
      }}
    >
      <Box
        sx={{
          minWidth: { xs: 480, sm: 0 },
        }}
      >
        <Stepper
          activeStep={activeStep === -1 ? 0 : activeStep}
          alternativeLabel
          connector={<GoldConnector />}
          sx={{
            "& .MuiStep-root": {
              px: { xs: 0.5, sm: 1 },
            },

            "& .MuiStepLabel-iconContainer": {
              paddingRight: 0,
            },

            "& .MuiStepLabel-label": {
              mt: 1.5,
              color: "#64748B",
              fontSize: {
                xs: "11px",
                sm: "13px",
              },
              fontWeight: 600,
              whiteSpace: "nowrap",
              transition: "all 0.3s ease",
            },

            "& .MuiStepLabel-label.Mui-active": {
              color: "#0891B2",
              fontWeight: 700,
            },

            "& .MuiStepLabel-label.Mui-completed": {
              color: "#23834B",
              fontWeight: 700,
            },
          }}
        >
          {steps.map((step, index) => {
            const completed =
              index < activeStep ||
              (isDelivered && index === activeStep);

            const current =
              index === activeStep && !isDelivered;

            return (
              <Step
                key={step}
                completed={completed}
                active={current}
              >
                <StepLabel
                  icon={
                    <Box
                      sx={{
                        width: { xs: 52, sm: 68 },
                        height: { xs: 52, sm: 68 },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "50%",
                        border: "3px solid",
                        position: "relative",
                        zIndex: 2,
                        fontSize: {
                          xs: 17,
                          sm: 20,
                        },
                        fontWeight: 700,
                        transition: "all 0.3s ease",

                        // Completed Circle
                        ...(completed && {
                          borderColor: "#A7E5C1",
                          backgroundColor: "#E8F8EE",
                          color: "#23834B",
                          boxShadow:
                            "0 3px 8px rgba(34,197,94,0.10)",
                        }),

                        // Current Circle
                        ...(current && {
                          borderColor: "#06B6D4",
                          backgroundColor: "#06B6D4",
                          color: "#FFFFFF",
                          boxShadow:
                            "0 4px 12px rgba(6,182,212,0.20)",
                          outline: "4px solid #CFFAFE",
                        }),

                        // Upcoming Circle
                        ...(!completed && !current && {
                          borderColor: "#E5E7EB",
                          backgroundColor: "#FFFFFF",
                          color: "#64748B",
                          boxShadow:
                            "0 2px 6px rgba(0,0,0,0.08)",
                        }),
                      }}
                    >
                      {completed ? (
                        <FontAwesomeIcon
                          icon={faCheck}
                          style={{ fontSize: 19 }}
                        />
                      ) : (
                        index + 1
                      )}
                    </Box>
                  }
                >
                  {step}
                </StepLabel>
              </Step>
            );
          })}
        </Stepper>
      </Box>
    </Box>
  );
};

export default OrderTrackingStepper;
