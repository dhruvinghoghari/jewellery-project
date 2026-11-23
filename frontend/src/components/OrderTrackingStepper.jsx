
import {
  Stepper,
  Step,
  StepLabel,
  StepConnector,
} from "@mui/material";

import { styled } from "@mui/material/styles";

import {
  faBox,
  faClipboardCheck,
  faGears,
  faTruckFast,
  faHouse,
  faCheck,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Gold Connector
const GoldConnector = styled(StepConnector)(() => ({
  "& .MuiStepConnector-line": {
    borderColor: "#E8DCCB",
    borderTopWidth: 3,
    borderRadius: 5,
  },

  "&.Mui-active .MuiStepConnector-line": {
    borderColor: "#A88241",
  },

  "&.Mui-completed .MuiStepConnector-line": {
    borderColor: "#16A34A",
  },
}));

// Order Steps
const steps = [
  { label: "Pending", icon: faBox },
  { label: "Confirmed", icon: faClipboardCheck },
  { label: "Processing", icon: faGears },
  { label: "Shipped", icon: faTruckFast },
  { label: "Delivered", icon: faHouse },
];

const OrderTrackingStepper = ({ status }) => {
  const activeStep = steps.findIndex(
    (step) => step.label === status
  );

  // Cancelled Order
  if (status === "Cancelled") {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <FontAwesomeIcon icon={faXmark} className="text-base" />
        </div>

        <div>
          <h3 className="text-sm font-bold text-rose-700">
            Order Cancelled
          </h3>

          <p className="mt-0.5 text-xs text-rose-500">
            This order has been cancelled successfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto py-4">
      <div className="min-w-[480px] px-2 sm:min-w-0">
        <Stepper
          activeStep={activeStep === -1 ? 0 : activeStep}
          alternativeLabel
          connector={<GoldConnector />}
          sx={{
            "& .MuiStep-root": {
              px: {
                xs: 0.5,
                sm: 1,
              },
            },

            "& .MuiStepConnector-root": {
              top: {
                xs: "20px",
                sm: "22px",
              },
            },

            "& .MuiStepConnector-line": {
              minWidth: 10,
            },
          }}
        >
          {steps.map((step, index) => {
            const completed = index < activeStep;
            const current = index === activeStep;

            return (
              <Step key={step.label}>
                <StepLabel
                  icon={
                    <div
                      className={`flex h-[42px] w-[42px] items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-[46px] sm:w-[46px] ${
                        completed
                          ? "border-green-600 bg-green-600 text-white"
                          : current
                          ? "border-[#A88241] bg-[#A88241] text-white shadow-md shadow-[#A88241]/25"
                          : "border-[#E8DCCB] bg-[#FCF8F2] text-[#A89784]"
                      }`}
                    >
                      <FontAwesomeIcon
                        icon={completed ? faCheck : step.icon}
                        className="text-sm sm:text-base"
                      />
                    </div>
                  }
                  sx={{
                    "& .MuiStepLabel-iconContainer": {
                      paddingRight: 0,
                    },

                    "& .MuiStepLabel-label": {
                      marginTop: "9px",
                      color: "#9A8978",
                      fontSize: {
                        xs: "11px",
                        sm: "12px",
                      },
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                    },

                    "& .MuiStepLabel-label.Mui-active": {
                      color: "#A88241",
                      fontWeight: 700,
                    },

                    "& .MuiStepLabel-label.Mui-completed": {
                      color: "#16A34A",
                      fontWeight: 700,
                    },
                  }}
                >
                  {step.label}
                </StepLabel>
              </Step>
            );
          })}
        </Stepper>
      </div>
    </div>
  );
};

export default OrderTrackingStepper;
