
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { styled } from "@mui/material/styles";

import {
  faShoppingCart,
  faTruckFast,
  faCreditCard,
  faBagShopping,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// ---------- Connector ----------
const GoldConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 26,
    left: "calc(-50% + 26px)",
    right: "calc(50% + 26px)",

    [theme.breakpoints.up("sm")]: {
      top: 34,
      left: "calc(-50% + 34px)",
      right: "calc(50% + 34px)",
    },
  },

  [`& .${stepConnectorClasses.line}`]: {
    borderColor: "#E5E7EB",
    borderTopWidth: 7,
    borderRadius: 10,
    transition: "all 0.4s ease",
  },

  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    borderColor: "#A7E5C1",
  },
}));

// ---------- Custom Step Icon ----------
const CustomStepIcon = ({ active, completed, icon }) => {
  const icons = {
    1: faShoppingCart,
    2: faTruckFast,
    3: faCreditCard,
    4: faBagShopping,
  };

  let styles = {
    border: "3px solid #E5E7EB",
    backgroundColor: "#FFFFFF",
    color: "#64748B",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
  };

  // Completed Circle
  if (completed) {
    styles = {
      border: "3px solid #A7E5C1",
      backgroundColor: "#E8F8EE",
      color: "#23834B",
      boxShadow: "0 3px 8px rgba(34,197,94,0.10)",
    };
  }

  // Active Circle
  else if (active) {
    styles = {
      border: "3px solid #06B6D4",
      backgroundColor: "#06B6D4",
      color: "#FFFFFF",
      boxShadow: "0 4px 12px rgba(6,182,212,0.20)",
      outline: "4px solid #CFFAFE",
    };
  }

  return (
    <Box
      sx={{
        ...styles,
        width: { xs: 52, sm: 68 },
        height: { xs: 52, sm: 68 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        position: "relative",
        zIndex: 2,
        fontSize: { xs: 17, sm: 20 },
        transition: "all 0.3s ease",
        boxSizing: "border-box",
      }}
    >
      <FontAwesomeIcon
        icon={completed ? faCheck : icons[icon]}
        style={{ fontSize: "20px" }}
      />
    </Box>
  );
};

// ---------- Label Styles ----------
const labelStyles = {
  "& .MuiStepLabel-label": {
    marginTop: { xs: "10px", sm: "14px" },
    fontSize: { xs: "11px", sm: "13px" },
    fontWeight: 600,
    letterSpacing: "0.2px",
    color: "#64748B",
    transition: "all 0.3s ease",
    whiteSpace: "nowrap",
  },

  "& .MuiStepLabel-label.Mui-active": {
    color: "#0891B2",
    fontWeight: 700,
  },

  "& .MuiStepLabel-label.Mui-completed": {
    color: "#23834B",
    fontWeight: 700,
  },
};

// ---------- Main Component ----------
function CheckoutStepper({ currentStep = 1 }) {
  const activeStep = Number(currentStep) >= 4
    ? 4
    : Math.min(Math.max(Number(currentStep) - 1, 0), 3);

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#F4FEFE",
        border: "1px solid #BDEFF2",
        borderRadius: "16px",
        padding: {
          xs: "24px 8px",
          sm: "30px 20px",
          md: "36px 28px",
        },
        boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
        overflowX: "auto",
      }}
    >
      <Box
        sx={{
          minWidth: { xs: 400, sm: 0 },
        }}
      >
        <Stepper
          alternativeLabel
          activeStep={activeStep}
          connector={<GoldConnector />}
          sx={{
            "& .MuiStep-root": {
              px: { xs: 0.5, sm: 1 },
            },

            "& .MuiStepLabel-iconContainer": {
              paddingRight: 0,
            },
          }}
        >
          <Step>
            <StepLabel
              slots={{ stepIcon: CustomStepIcon }}
              sx={labelStyles}
            >
              Cart
            </StepLabel>
          </Step>

          <Step>
            <StepLabel
              slots={{ stepIcon: CustomStepIcon }}
              sx={labelStyles}
            >
              Checkout
            </StepLabel>
          </Step>

          <Step>
            <StepLabel
              slots={{ stepIcon: CustomStepIcon }}
              sx={labelStyles}
            >
              Payment
            </StepLabel>
          </Step>

          <Step>
            <StepLabel
              slots={{ stepIcon: CustomStepIcon }}
              sx={labelStyles}
            >
              Order Placed
            </StepLabel>
          </Step>
        </Stepper>
      </Box>
    </Box>
  );
}

export default CheckoutStepper;
