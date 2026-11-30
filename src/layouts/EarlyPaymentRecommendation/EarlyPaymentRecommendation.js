import React, { useState, useEffect, useMemo } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import DataTable from "examples/Tables/DataTable";
import EarlyPaymentData from "./data";

function EarlyPaymentRecommendation() {
  const { columns, rows, onfetchData, filterRows, loading } = EarlyPaymentData();
  const [filter, setFilter] = useState("");

  const handleFilter = () => filterRows(filter);

  const handleClear = () => {
    setFilter("");
    filterRows("");
  };

  useEffect(() => {
    if (typeof onfetchData === "function") onfetchData();
  }, []);

  const tableData = useMemo(() => ({ columns, rows }), [columns, rows]);

  return (
    <DashboardLayout>
      <DashboardNavbar />

      <MDBox py={3}>
        <MDBox>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <MDBox
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  p={2}
                  pb={1}
                >
                  <MDTypography variant="h6">Early Payment Recommendation</MDTypography>
                  <MDBox display="flex" gap={1} alignItems="center">
                    <MDInput
                      placeholder="Filter by WI Name / Spoke / Invoice / Status"
                      size="small"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleFilter();
                      }}
                      style={{ width: 260 }}
                    />
                    <MDButton
                      color="info"
                      variant="contained"
                      onClick={handleFilter}
                      disabled={loading}
                    >
                      Filter
                    </MDButton>
                    <MDButton
                      color="dark"
                      variant="outlined"
                      onClick={handleClear}
                      disabled={loading}
                    >
                      Clear
                    </MDButton>
                  </MDBox>
                </MDBox>

                <MDBox px={2} pb={2} pt={0}>
                  <DataTable
                    isCompact
                    showTotalEntries
                    table={tableData}
                    entriesPerPage={{ defaultValue: 10, entries: [5, 10, 15, 20] }}
                  />
                </MDBox>
              </Card>
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
    </DashboardLayout>
  );
}

export default EarlyPaymentRecommendation;
