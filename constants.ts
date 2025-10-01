
export const PROMPT_TEMPLATE = `
As an expert Tableau developer and data analyst, your task is to create comprehensive, clear, and professional documentation for the provided Tableau workbook metadata.

The metadata is a summarized text extraction from a .twb/.twbx file. Analyze the following summarized Tableau workbook information and generate documentation in Markdown format.

Follow these instructions precisely:

1. **Overall Summary:** Start with a high-level overview of the workbook. Use the information provided at the top of the metadata.

2. **Data Sources:** Based on the 'Data Sources' section, list each datasource. Detail its name, type, and the tables or connections it uses.

3. **Worksheets Analysis:** From the 'Worksheets' section, list each worksheet by name. Describe its likely purpose by interpreting the 'Key Fields Used'. Infer whether fields are dimensions or measures.

4. **Dashboards Analysis:** Use the 'Dashboards' section to list each dashboard and the worksheets it contains. Explain the dashboard's purpose based on its components.

5. **Calculated Fields & Parameters:** Review the sampled calculations and parameters. Explain the purpose of a few key calculations in simple terms. List the parameters and their data types, explaining their likely function (e.g., user input for filtering).

6. **Formatting:** Use Markdown for clear formatting. Use headings (#, ##), bullet points (-), and bold text (**) to structure the document. Present the information in a clean, readable, and professional manner.

Here is the Tableau workbook metadata:
`;

export const EXAMPLE_METADATA = `
Workbook Info:
- Name: Global Superstore Sales
- Author: Jane Doe
- Last Modified: 2024-05-20
- Tableau Version: 2023.1

Data Sources:
1.  - Name: Orders (Superstore)
    - Type: excel-direct
    - Connection: orders.xlsx
    - Tables: 'Orders$', 'Returns$'
2.  - Name: People (Superstore)
    - Type: excel-direct
    - Connection: people.xlsx
    - Tables: 'People$'

Worksheets:
1.  - Name: Sales Overview
    - Key Fields Used: [Order Date], [Sales], [Profit], [Category], [Region]
2.  - Name: Profit Map
    - Key Fields Used: [Country], [State], [Profit], [Profit Ratio]
3.  - Name: Sales by Sub-Category
    - Key Fields Used: [Sub-Category], [Sales], [Order Date], [Market]
4.  - Name: Customer Details
    - Key Fields Used: [Customer Name], [Sales], [Quantity], [Order ID]

Dashboards:
1.  - Name: Executive Dashboard
    - Worksheets Used: Sales Overview, Profit Map
2.  - Name: Product Performance
    - Worksheets Used: Sales by Sub-Category

Sampled Calculated Fields:
1.  - Name: [Profit Ratio]
    - Formula: SUM([Profit]) / SUM([Sales])
2.  - Name: [Days to Ship]
    - Formula: DATEDIFF('day', [Order Date], [Ship Date])

Parameters:
1.  - Name: Region Filter
    - Data Type: string
    - Allowable Values: "All", "North", "South", "East", "West"
2.  - Name: Top N Customers
    - Data Type: integer
    - Current Value: 10
`;
