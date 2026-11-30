import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import InvoiceManagement from "layouts/Invoice Management/InvoiceManagement";
import ApproveInvoice from "layouts/Approve Invoice/ApproveInvoice";
import InvoiceStatus from "layouts/Invoice Status/InvoiceStatus";
import "./InvoiceManagementHub.css";

export default function InvoiceManagementHub() {
  const [value, setValue] = useState(0);
  const location = useLocation();

  const hashToIndex = {
    "invoice-management": 0,
    "approve-invoice": 1,
    "invoice-status": 2,
  };

  useEffect(() => {
    // Extract sub-hash from double hash: #/admin/invoice_management#invoice-status
    const hashParts = location.hash.split("#");
    const subHash = hashParts[hashParts.length - 1] || "";

    if (subHash && hashToIndex.hasOwnProperty(subHash)) {
      setValue(hashToIndex[subHash]);
    } else {
      setValue(0);
    }
  }, [location.hash]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    const indexToHash = ["invoice-management", "approve-invoice", "invoice-status"];
    const hash = indexToHash[newValue] || "";
    if (hash) window.location.hash = hash;
  };

  // Extract sub-hash from double hash: #/admin/invoice_management#invoice-status
  const hashParts = location.hash.split("#");
  const child = hashParts[hashParts.length - 1] || "invoice-management";

  const getTitleByChild = () => {
    switch (child) {
      case "invoice-management":
        return "Invoice Management";
      case "approve-invoice":
        return "Approve Invoice";
      case "invoice-status":
        return "Invoice Status";
      default:
        return "Invoice Management";
    }
  };

  const getChildComponent = () => {
    switch (child) {
      case "approve-invoice":
        return <ApproveInvoice showTitle={false} />;
      case "invoice-status":
        return <InvoiceStatus showTitle={false} />;
      case "invoice-management":
      default:
        return <InvoiceManagement showTitle={false} />;
    }
  };

  const title = getTitleByChild();

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox mt={8}>
        <MDBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <MDBox pt={3} pl={3}>
                  <Typography variant="h6">{title}</Typography>
                </MDBox>
                <MDBox pt={1} pl={2}>
                  {getChildComponent()}
                </MDBox>
              </Card>
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
    </DashboardLayout>
  );
}
