import MDTypography from "components/MDTypography";
import axios from "axios";
import { useState, useEffect } from "react";
import { Icon, IconButton } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useFetchScfApi } from "customHook/useFetchScfApi";
import { useSessionId } from "customHook/useSessionId";

const viewDoc = async (item) => {
  const wiName = item.processid; // Change to match the API response
  console.log(wiName + " WID");

  const sID = await useSessionId(); // Make sure to await for the session ID
  console.log(sID + " SID");

  // Get user type from localStorage
  const userType = localStorage.getItem("type");

  // Set initial wid based on user type
  let wid = userType === "Anchor" ? 2 : 1;

  const url = `https://scfdemo.newgensoftware.net/webdesktop/login/mailloginclient.app?&CalledFrom=OPENWI&pid=${wiName}&wid=${wid}&SessionId=${sID}&UserIndex=27&UserName=vijay&CabinetName=newgenibps`;

  const newWindow = window.open(url);

  // If wid=2 didn't open, try with wid=1
  if (wid === 2 && (!newWindow || newWindow.closed)) {
    setTimeout(() => {
      const fallbackUrl = `https://scfdemo.newgensoftware.net/webdesktop/login/mailloginclient.app?&CalledFrom=OPENWI&pid=${wiName}&wid=1&SessionId=${sID}&UserIndex=27&UserName=vijay&CabinetName=newgenibps`;
      window.open(fallbackUrl);
    }, 500);
  }

  console.log(item);
};
const transformData = (data) => {
  return data.map((item) =>
    Object.fromEntries(
      Object.entries(item).map(([key, value]) => {
        if (key === "view") {
          return [
            key,
            <IconButton
              key={key}
              size="small"
              disableRipple
              color="inherit"
              onClick={() => viewDoc(item)}
            >
              <Icon>visibility</Icon>
            </IconButton>,
          ];
        } else {
          return [
            key,
            <MDTypography key={key} variant="caption" color="text" fontWeight="medium">
              {value}
            </MDTypography>,
          ];
        }
      })
    )
  );
};

export default function DataTable() {
  const [rows, setRows] = useState([]);

  const { isPending, error, data, isFetching } = useQuery({
    queryKey: ["repoData"],
    queryFn: async () => {
      const data = await useFetchScfApi({
        url: "https://scfdemo.newgensoftware.net:8443/scf/fetchDataDescrepancy",
      });

      setRows(transformData(data));
      return await data;
    },
  });

  console.log(data);

  return {
    columns: [
      {
        Header: "Reference Number",
        accessor: "processid", // Match the API response
        width: "20%",
        align: "left",
      },
      { Header: "Transaction Date", accessor: "transdate", align: "left" },
      { Header: "Spoke Name", accessor: "vendorname", width: "15%", align: "left" }, // Match the API response
      { Header: "Anchor Name", accessor: "anchorname", width: "15%", align: "left" }, // Match the API response
      { Header: "View", accessor: "view", align: "center" },
    ],

    rows,
  };
}
