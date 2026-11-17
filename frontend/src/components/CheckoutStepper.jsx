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

// ---------- Connector (no gap, touches icons) ----------
// Icon size: 52px (mobile) / 64px (sm+)  => offset = half of icon size
const GoldConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 25, // (52 / 2) - (line height / 2)
    left: "calc(-50% + 26px)",
    right: "calc(50% + 26px)",

    [theme.breakpoints.up("sm")]: {
      top: 31, // (64 / 2) - (line height / 2)
      left: "calc(-50% + 32px)",
      right: "calc(50% + 32px)",
    },
  },

  [`& .${stepConnectorClasses.line}`]: {
    height: 2,
    border: 0,
    borderRadius: 0,
    backgroundColor: "#E8D9C5",
    transition: "background-color 0.3s ease",
  },

  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundColor: "#16A34A",
  },

  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundColor: "#16A34A",
  },
}));

// ---------- Custom Step Icon ----------
const CustomStepIcon = ({ active, completed, icon }) => {
  const icons = {
    1: faShoppingCart,
    2: faTruckFast,
    3: faCreditCard,
    4: faBagShopping, // Order Placed
  };

  const isLast = Number(icon) === 4;

  let styles = {
    border: "1.5px solid #E0D2BC",
    backgroundColor: "#FFFFFF",
    color: "#A47743",
    boxShadow: "none",
  };

  if (completed) {
    styles = {
      border: "1.5px solid #16A34A",
      backgroundColor: "#DCFCE7", // light green round bg
      color: "#16A34A",
      boxShadow: "none",
    };
  } else if (active && isLast) {
    // Order placed = final success state
    styles = {
      border: "1.5px solid #16A34A",
      backgroundColor: "#16A34A",
      color: "#FFFFFF",
      boxShadow: "0 0 0 5px rgba(22, 163, 74, 0.15)",
    };
  } else if (active) {
    styles = {
      border: "1.5px solid #75452D",
      backgroundColor: "#75452D",
      color: "#FFFFFF",
      boxShadow: "0 0 0 5px rgba(117, 69, 45, 0.12)",
    };
  }

  const showCheck = completed || (active && isLast);

  return (
    <div
      style={styles}
      className="
        relative z-[1]
        box-border
        flex items-center justify-center
        rounded-full
        h-[52px] w-[52px]
        sm:h-[64px] sm:w-[64px]
        text-[17px] sm:text-[19px]
        transition-all duration-300 ease-in-out
      "
    >
      <FontAwesomeIcon icon={showCheck ? faCheck : icons[icon]} />
    </div>
  );
};

// ---------- Label Styles ----------
const labelStyles = {
  "& .MuiStepLabel-label": {
    marginTop: "12px",
    fontSize: { xs: "11px", sm: "13px" },
    fontWeight: 500,
    letterSpacing: "0.2px",
    color: "#A89A88",
    transition: "all 0.25s ease",
    whiteSpace: "nowrap",
  },
  "& .MuiStepLabel-label.Mui-active": {
    color: "#75452D",
    fontWeight: 600,
  },
  "& .MuiStepLabel-label.Mui-completed": {
    color: "#16A34A",
    fontWeight: 600,
  },
};

// ---------- Main Component ----------
function CheckoutStepper({ currentStep = 1 }) {
  const activeStep = Math.min(Math.max(Number(currentStep) - 1, 0), 3);

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#F7F5F2",
        border: "1px solid #E5E0D8",
        borderRadius: "20px",
        padding: {
          xs: "20px 8px",
          sm: "26px 20px",
          md: "30px 28px",
        },
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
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
        }}
      >
        <Step>
          <StepLabel slots={{ stepIcon: CustomStepIcon }} sx={labelStyles}>
            Cart
          </StepLabel>
        </Step>

        <Step>
          <StepLabel slots={{ stepIcon: CustomStepIcon }} sx={labelStyles}>
            Checkout
          </StepLabel>
        </Step>

        <Step>
          <StepLabel slots={{ stepIcon: CustomStepIcon }} sx={labelStyles}>
            Payment
          </StepLabel>
        </Step>

        <Step>
          <StepLabel slots={{ stepIcon: CustomStepIcon }} sx={labelStyles}>
            Order Placed
          </StepLabel>
        </Step>
      </Stepper>
    </Box>
  );
}

export default CheckoutStepper;