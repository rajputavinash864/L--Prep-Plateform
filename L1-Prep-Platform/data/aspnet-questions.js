// ASP.NET MVC & Web Questions
const aspnetQuestions = [
  {
    question: "The method that transfers ASP.NET execution to another page, but returns to the original page when done is?",
    options: ["Server.Transfer()", "Server.Redirect()", "Server.Execute()", "Server.Return()"],
    correct: 2,
    explanation: "Server.Execute() transfers execution to another page and then RETURNS to the original page after that page finishes. Server.Transfer() transfers permanently without returning. Response.Redirect() sends a new request to the browser.",
    whyWrong: ["Server.Transfer() transfers permanently — does not return.", "Server.Redirect() sends HTTP 302 to browser — new request, no return.", "Server.Return() does not exist in ASP.NET."],
    tip: "Server.Execute() = go and come back. Server.Transfer() = go and stay. Response.Redirect() = tell browser to go somewhere new."
  },
  {
    question: "Om wants to clean up and exit the session. Which code snippet should you recommend?",
    options: [
      "protected void Session_End(object sender, EventArgs e) { Session.Abandon(); }",
      "protected void Session_Start(object sender, EventArgs e) { Session.Abandon(); }",
      "protected void Application_End(object sender, EventArgs e) { Session.Abandon(); }",
      "protected void Application_Start(object sender, EventArgs e) { Session.Abandon(); }"
    ],
    correct: 0,
    explanation: "Session_End is the correct event handler in Global.asax to clean up when a session ends. Session.Abandon() explicitly terminates the session and releases its resources.",
    whyWrong: ["Session_Start fires when a session BEGINS — wrong event.", "Application_End fires when the entire application ends — not per session.", "Application_Start fires when the app starts — wrong event."],
    tip: "Session events: Session_Start (begin), Session_End (end). Application events: Application_Start, Application_End. Use Session.Abandon() to kill a session."
  },
  {
    question: "Ragini wants to validate an Employee Name textbox to allow only alphabets. Which validation control should you suggest?",
    options: ["ValidationSummary", "RequiredFieldValidator", "CompareValidator", "RegularExpressionValidator"],
    correct: 3,
    explanation: "RegularExpressionValidator validates input against a regular expression pattern. To allow only alphabets, use pattern: ^[a-zA-Z]+$. This is the correct control for format-based validation.",
    whyWrong: ["ValidationSummary displays a summary of all validation errors — not a validator itself.", "RequiredFieldValidator only checks if the field is empty.", "CompareValidator compares two fields or a field against a value."],
    tip: "Validation controls: Required=not empty, Compare=compare values, Range=within range, RegEx=pattern match, Custom=custom logic, Summary=display all errors."
  },
  {
    question: "Which directive associates aliases with namespaces and class names for notation in custom server controls?",
    options: ["@Register", "@Reference", "@Master", "@Control"],
    correct: 0,
    explanation: "@Register directive registers custom server controls or user controls on a page, associating a tag prefix (alias) with a namespace and assembly. Example: <%@ Register TagPrefix='uc' Namespace='MyControls' Assembly='MyAssembly' %>",
    whyWrong: ["@Reference adds a reference to another page or user control.", "@Master specifies the master page for a content page.", "@Control defines attributes for a user control file."],
    tip: "@Register = register custom controls with tag prefix. @Page = page-level settings. @Import = import namespace. @Master = specify master page."
  },
  {
    question: "Banu needs to sort data in GridView. What are the best options? (Multiple correct)",
    options: ["Set the AllowSorting property to True", "Choose the Enable Sorting option from the smart tag", "Set the AllowSorting property to false", "Sorting cannot be enabled in GridView"],
    correct: [0, 1],
    explanation: "Both options A and B enable sorting in GridView. Setting AllowSorting=True programmatically or using the smart tag 'Enable Sorting' in design view both achieve the same result.",
    whyWrong: ["AllowSorting=false disables sorting.", "Sorting CAN be enabled in GridView — it's a built-in feature."],
    tip: "GridView sorting: set AllowSorting=True and handle the Sorting event. Also set SortExpression on each column."
  },
  {
    question: "John wants to view variables in the current scope of execution while debugging. Which window should he use?",
    options: ["Autos Window", "Watch Window", "Locals Window", "Scope Window"],
    correct: 2,
    explanation: "The Locals Window shows all variables in the CURRENT scope of execution automatically. You don't need to add variables manually — it shows everything in scope at the current breakpoint.",
    whyWrong: ["Autos Window shows variables used in the current and previous statements.", "Watch Window shows variables you manually add to watch.", "Scope Window does not exist in Visual Studio."],
    tip: "Locals = current scope auto. Autos = current+previous statements. Watch = manually added. Immediate = execute expressions."
  },
  {
    question: "State True or False: Repeater control is a template-based container control with no basic rendering of its own.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. The Repeater control is a pure template-based control — it has NO built-in HTML rendering. You define ALL the HTML through templates (HeaderTemplate, ItemTemplate, FooterTemplate, etc.). This gives maximum control over output.",
    whyWrong: ["FALSE is incorrect — Repeater truly has no default rendering."],
    tip: "Repeater = no default rendering, pure templates. DataList = some default rendering. GridView = full default table rendering."
  },
  {
    question: "Bijoy wants users to login with organizational accounts from Active Directory or Azure AD. What should you suggest?",
    options: ["Asp.Net MemberShip", "Windows Authentication", "Basic Authentication", "Asp.Net Identity"],
    correct: 3,
    explanation: "ASP.NET Identity supports external authentication providers including Azure Active Directory and on-premises AD via OAuth/OpenID Connect. It's the modern authentication framework for ASP.NET applications.",
    whyWrong: ["ASP.NET Membership is the older system — doesn't natively support Azure AD.", "Windows Authentication works for intranet/on-premises AD but not Azure AD.", "Basic Authentication sends credentials in plain text — not suitable for AD integration."],
    tip: "ASP.NET Identity = modern auth framework supporting social logins, Azure AD, OAuth. Membership = legacy system."
  },
  {
    question: "Madhu wants to access specific components of Master Page from the content page. What should you suggest?",
    options: [
      "<%@MasterType Path='~/Site1.Master'%>",
      "<%@MasterType VirtualPath='~/Site1.Master'%>",
      "<@MasterType VirtualPath='~/Site1.Master'>",
      "<@MasterType MasterPath='~/Site1.Master'>"
    ],
    correct: 1,
    explanation: "<%@MasterType VirtualPath='~/Site1.Master'%> is the correct directive. It creates a strongly-typed reference to the master page, allowing you to access its public properties and methods from the content page using the Master property.",
    whyWrong: ["Path is not a valid attribute for MasterType — VirtualPath is correct.", "Missing % in the closing tag — invalid syntax.", "MasterPath is not a valid attribute for MasterType."],
    tip: "MasterType directive with VirtualPath creates strongly-typed Master reference. Then use: ((SiteMaster)this.Master).MyProperty"
  },
  {
    question: "Which namespace contains the MVC AjaxHelper class?",
    options: ["System.Web.Ajax", "System.Web.UI.Ajax", "System.Web.MVC.UI.Ajax", "System.Web.Mvc.Ajax"],
    correct: 3,
    explanation: "The AjaxHelper class is in the System.Web.Mvc.Ajax namespace. It provides helper methods for creating Ajax-enabled links and forms in ASP.NET MVC views.",
    whyWrong: ["System.Web.Ajax does not exist.", "System.Web.UI.Ajax is for ASP.NET Web Forms UpdatePanel, not MVC.", "System.Web.MVC.UI.Ajax — wrong casing, MVC namespace uses lowercase 'Mvc'."],
    tip: "ASP.NET MVC namespaces use lowercase 'Mvc': System.Web.Mvc, System.Web.Mvc.Ajax, System.Web.Mvc.Html."
  }
];

const aspnetQuestions2 = [
  {
    question: "What will be the output of this Razor code?\n@for (int counter = 1; counter <= 3; counter++) { <div>@counter</div> }",
    options: ["123", "1 2 3", "<div>1</div><div>2</div><div>3</div>", "<div>1</div> three times"],
    correct: 2,
    explanation: "The Razor for loop renders a <div> tag for each iteration. counter goes 1, 2, 3 — so output is three div tags: <div>1</div><div>2</div><div>3</div>. Razor renders HTML mixed with C# seamlessly.",
    whyWrong: ["123 would be output without HTML tags.", "1 2 3 is plain text without tags.", "<div>1</div> three times would mean counter never increments."],
    tip: "Razor syntax: @variable outputs value, @{ } for code blocks, @for/@if for control flow. HTML tags are rendered as-is."
  },
  {
    question: "In ASP.NET MVC, which folder is used for storing static files like CSS, images etc?",
    options: ["Models", "Views", "Controllers", "Content"],
    correct: 3,
    explanation: "The Content folder in ASP.NET MVC is the conventional location for static files like CSS stylesheets, images, and other static assets. Scripts folder is for JavaScript files.",
    whyWrong: ["Models folder contains model classes.", "Views folder contains .cshtml view files.", "Controllers folder contains controller classes."],
    tip: "MVC folder structure: Models (data), Views (UI), Controllers (logic), Content (CSS/images), Scripts (JS), App_Start (config)."
  },
  {
    question: "In ASP.NET MVC, which Entity Framework approach writes C# classes first and uses those to create the database?",
    options: ["Schema First Approach", "Model First Approach", "Code First Approach", "None of the above"],
    correct: 2,
    explanation: "Code First Approach: you write C# POCO classes first, then EF generates the database schema from those classes. This is the most popular approach in modern ASP.NET MVC applications.",
    whyWrong: ["Schema First is not a standard EF term.", "Model First uses the edmx visual designer to create the model, then generates DB.", "Code First is a valid and correct answer."],
    tip: "Code First = C# classes → DB. Model First = edmx designer → DB. Database First = existing DB → C# classes."
  },
  {
    question: "How do you delete a cookie in ASP.NET?",
    options: [
      "HttpCookie c = Request.Cookies[\"UserName\"]; c.Expires = DateTime.Now.AddDays(-1);",
      "HttpCookie c = Request.Cookies[\"UserName\"]; c.ExpiryTime = DateTime.Now.AddDays(+1);",
      "HttpCookie c = Request.Cookies[\"UserName\"]; c.Remove();",
      "Request.Cookies[\"UserName\"].Remove();"
    ],
    correct: 0,
    explanation: "To delete a cookie, set its Expires date to a past date (e.g., DateTime.Now.AddDays(-1)). The browser will then discard the cookie. You must also add the modified cookie back to Response.Cookies.",
    whyWrong: ["ExpiryTime is not a valid property — Expires is correct.", "HttpCookie has no Remove() method.", "Request.Cookies collection has no Remove() method that deletes from browser."],
    tip: "Delete cookie: set Expires = DateTime.Now.AddDays(-1) then Response.Cookies.Add(cookie). Setting past date tells browser to discard it."
  },
  {
    question: "Are live() and die() methods available in jQuery 1.9?",
    options: ["True", "False"],
    correct: 1,
    explanation: "FALSE. live() and die() were REMOVED in jQuery 1.9. They were deprecated in jQuery 1.7. Use on() and off() instead. on() is the modern replacement for live(), bind(), and delegate().",
    whyWrong: ["True is incorrect — live() and die() were removed in jQuery 1.9."],
    tip: "jQuery 1.9 removed: live(), die(), bind(), unbind(). Use on() and off() instead. on() supports event delegation too."
  },
  {
    question: "For a dashboard combining data from order, shipping, and accounting systems (used only on this page), what is the best implementation?",
    options: [
      "Make various data requests and compile information in the controller for display",
      "Create individual models for each request, then a view-specific model that merges the data",
      "Create a model for summary data and handle all data requests within that model",
      "Create individual models for each request and merge data on the client side"
    ],
    correct: 1,
    explanation: "Best practice in MVC: create individual models for each data source (separation of concerns), then create a view-specific ViewModel that combines them. This keeps models focused and the ViewModel tailored to the view's needs.",
    whyWrong: ["Compiling in controller violates separation of concerns — controller should be thin.", "One model handling all requests violates single responsibility principle.", "Client-side merging is inefficient and exposes more data than needed."],
    tip: "MVC best practice: thin controllers, fat models. Use ViewModels to combine multiple models for a specific view."
  },
  {
    question: "What is the simplest way to create an event handler for the default event of a server control in Design view?",
    options: ["Open code-behind and write the code", "Right-click and select Create Handler", "Drag an event handler from ToolBox", "Double-click the control"],
    correct: 3,
    explanation: "Double-clicking a server control in Design view automatically creates the default event handler in the code-behind file and switches to it. This is the fastest and simplest way.",
    whyWrong: ["Opening code-behind manually is slower.", "Right-click doesn't have a 'Create Handler' option directly.", "You cannot drag event handlers from the ToolBox."],
    tip: "Double-click control in Design view = auto-creates default event handler. For non-default events, use the Properties window Events tab."
  },
  {
    question: "An unhandled exception occurred in ASP.NET. How do you retrieve the exception object at application level?",
    options: [
      "Exception ex = Server.Get()",
      "Exception ex = Server.GetException()",
      "Exception ex = Server.GetLastError()",
      "Exception ex = Server.GetLastException()"
    ],
    correct: 2,
    explanation: "Server.GetLastError() returns the last exception that occurred on the server. This is used in Application_Error event in Global.asax to handle unhandled exceptions at the application level.",
    whyWrong: ["Server.Get() does not exist.", "Server.GetException() does not exist.", "Server.GetLastException() does not exist — it's GetLastError()."],
    tip: "Server.GetLastError() in Application_Error (Global.asax) gets the unhandled exception. Call Server.ClearError() after handling it."
  },
  {
    question: "Which data source can be used for binding a site map with navigation controls?",
    options: ["SiteDataSource", "SiteMapDataSource", "SiteMapPath", "SiteMapDataPath"],
    correct: 1,
    explanation: "SiteMapDataSource is the data source control that reads from the web.sitemap file and provides data to navigation controls like Menu, TreeView, and SiteMapPath.",
    whyWrong: ["SiteDataSource does not exist.", "SiteMapPath is a navigation control (breadcrumb), not a data source.", "SiteMapDataPath does not exist."],
    tip: "SiteMapDataSource = data source for site map. SiteMapPath = breadcrumb control. Both work with web.sitemap file."
  },
  {
    question: "When creating a custom HTTP handler, what parameter is passed into the ProcessRequest method?",
    options: ["object, EventArgs", "HttpApplication", "HttpContext", "Object"],
    correct: 2,
    explanation: "The IHttpHandler interface's ProcessRequest method takes an HttpContext parameter. HttpContext provides access to Request, Response, Session, Server, and all other HTTP context objects.",
    whyWrong: ["object, EventArgs is the signature for event handlers, not HTTP handlers.", "HttpApplication is passed to HTTP modules, not handlers.", "Object (generic) is too vague — it's specifically HttpContext."],
    tip: "IHttpHandler: void ProcessRequest(HttpContext context). bool IsReusable { get; }. These two members must be implemented."
  }
];

const aspnetQuestions3 = [
  {
    question: "Which class do you implement to customize the storage of ViewState into SQL Server?",
    options: ["SaveViewState", "LoadViewState", "PageStatePersister", "SqlPageStatePersister"],
    correct: 3,
    explanation: "SqlPageStatePersister stores ViewState in SQL Server instead of the page. It inherits from PageStatePersister. Override the Load() and Save() methods to customize ViewState storage.",
    whyWrong: ["SaveViewState is a method on the Page class, not a class to implement.", "LoadViewState is also a method on the Page class.", "PageStatePersister is the abstract base class — SqlPageStatePersister is the SQL-specific implementation."],
    tip: "PageStatePersister = abstract base for ViewState storage. SqlPageStatePersister = SQL Server storage. SessionPageStatePersister = Session storage."
  },
  {
    question: "State True or False: ASP.NET web application doesn't run by itself, it runs inside the process of IIS.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. ASP.NET applications run inside IIS (Internet Information Services) worker process (w3wp.exe). IIS hosts the ASP.NET runtime. The application cannot run standalone without a web server.",
    whyWrong: ["FALSE is incorrect — ASP.NET requires IIS (or IIS Express for development) to run."],
    tip: "ASP.NET runs in IIS worker process w3wp.exe. IIS Express is used for development. Kestrel is used in ASP.NET Core."
  },
  {
    question: "When an .aspx page is requested from the web server, the output will be rendered to the browser in which format?",
    options: ["HTML", "XML", "JSP", "WML"],
    correct: 0,
    explanation: "ASP.NET .aspx pages are compiled and executed on the server, and the output sent to the browser is pure HTML. The server-side code (C#/VB.NET) is processed on the server — the browser only receives HTML.",
    whyWrong: ["XML is not the default output format for .aspx pages.", "JSP is Java Server Pages — a different technology.", "WML is for WAP/mobile devices — not standard browser output."],
    tip: "ASP.NET server-side code → processed on server → HTML sent to browser. Browser never sees C# code."
  },
  {
    question: "You need to cache data returned by an MVC action method for 60 seconds. What should you do?",
    options: [
      "Add [OutputCache(Duration=60)] section to web.config",
      "Add Cache.Insert(\"key\", \"ProductView\", null, DateTime.Now.AddMinutes(60), TimeSpan.Zero) in controller",
      "Add [OutputCache(Duration=60)] attribute to the action method",
      "Add <%@ OutputCache Duration='60' VaryByParam='*'%> directive to the view"
    ],
    correct: 2,
    explanation: "In ASP.NET MVC, the [OutputCache(Duration=60)] attribute is applied directly to the action method to cache its output for 60 seconds. This is the correct MVC approach.",
    whyWrong: ["web.config OutputCache is for Web Forms, not MVC action methods.", "Cache.Insert is the Web Forms approach — not the MVC way.", "<%@ OutputCache %> directive is Web Forms syntax, not used in MVC views."],
    tip: "MVC caching: [OutputCache(Duration=60)] on action method. Web Forms: <%@ OutputCache %> directive on .aspx page."
  },
  {
    question: "How do you explicitly kill a user session in ASP.NET?",
    options: ["Session.Close()", "Session.Discard()", "Session.Abandon()", "None of the above"],
    correct: 2,
    explanation: "Session.Abandon() explicitly terminates the current session, removes all session variables, and fires the Session_End event. The session ID cookie remains but the session data is cleared.",
    whyWrong: ["Session.Close() does not exist in ASP.NET.", "Session.Discard() does not exist in ASP.NET.", "Session.Abandon() is the correct method."],
    tip: "Session.Abandon() = kill session immediately. Session.Clear() = remove all values but keep session alive. Session.RemoveAll() = same as Clear()."
  },
  {
    question: "To raise the DeleteCommand event in a DataList by clicking a LinkButton, what should you do?",
    options: [
      "Set CommandName='delete' in the LinkButton",
      "Set the OnDelete property of the DataList to the ID of the LinkButton",
      "A DataList control cannot raise an event in response to child control events",
      "A DataList control cannot contain child controls"
    ],
    correct: 0,
    explanation: "Setting CommandName='delete' on the LinkButton inside the DataList causes the DataList to raise the DeleteCommand event when that button is clicked. The DataList bubbles up command events from child controls.",
    whyWrong: ["OnDelete is not a valid property of DataList.", "DataList CAN raise events from child controls — it bubbles command events.", "DataList CAN contain child controls — that's its purpose."],
    tip: "DataList command events: set CommandName on child button. Values: 'delete', 'edit', 'update', 'cancel', 'select' trigger corresponding events."
  },
  {
    question: "The jQuery load() function is used to:",
    options: ["Load cookie values from a request", "Load user credentials", "Load HTML content from the server", "Load server variables from a request"],
    correct: 2,
    explanation: "jQuery's load() method loads HTML content from the server via AJAX and inserts it into the selected element. Example: $('#div1').load('page.html') fetches page.html and puts its content into #div1.",
    whyWrong: ["load() does not handle cookies.", "load() does not handle credentials.", "load() does not load server variables."],
    tip: "$(selector).load(url) = fetch HTML from url and insert into selector. It's a shorthand AJAX method for loading HTML fragments."
  },
  {
    question: "Which methods help the RoleProvider determine whether a user is assigned a role? (Choose all that apply)",
    options: ["GetRoles", "GetRolesForUser", "IsUserInRole", "FindUsersInRole"],
    correct: [1, 2],
    explanation: "GetRolesForUser() returns all roles for a specific user. IsUserInRole() checks if a user belongs to a specific role. These are the two methods that determine role assignment for a user.",
    whyWrong: ["GetRoles() returns all roles in the system — not user-specific.", "FindUsersInRole() finds users in a role — not checking if a user has a role."],
    tip: "RoleProvider key methods: GetRolesForUser(username), IsUserInRole(username, roleName), GetUsersInRole(roleName), FindUsersInRole(roleName, usernameToMatch)."
  },
  {
    question: "You need to cache data in an ASP.NET MVC web farm where servers share session state. What should you implement?",
    options: ["ASP.NET session state", "A local database", "A state server", "Session ID"],
    correct: 2,
    explanation: "In a web farm, a State Server (ASP.NET State Service) stores session state centrally so all servers in the farm can access the same session data. This ensures session persistence across server requests.",
    whyWrong: ["Default ASP.NET session state is in-process — not shared across servers.", "A local database per server won't share state across the farm.", "Session ID alone doesn't store state — it just identifies the session."],
    tip: "Web farm session options: StateServer (central state service), SQLServer (database), Custom provider. InProc only works for single server."
  },
  {
    question: "Forms authentication is complete. How do you register the authentication cookie for use throughout the user's visit?",
    options: [
      "FormsAuthentication.SetAuthCookie",
      "FormsAuthenticationCookie = new FormsAuthenticationCookie()",
      "FormsAuthentication.ClearAuthCookie",
      "MembershipProvider.User"
    ],
    correct: 0,
    explanation: "FormsAuthentication.SetAuthCookie(username, createPersistentCookie) creates and sets the authentication cookie after successful login. This registers the user as authenticated for subsequent requests.",
    whyWrong: ["FormsAuthenticationCookie is not a valid class.", "ClearAuthCookie removes the cookie — used for logout.", "MembershipProvider.User is not a valid method for setting auth cookies."],
    tip: "Login: FormsAuthentication.SetAuthCookie(user, false). Logout: FormsAuthentication.SignOut(). Redirect: FormsAuthentication.RedirectFromLoginPage()."
  },
  {
    question: "Which of the following is NOT a valid ActionResult type in ASP.NET MVC?",
    options: ["FileContentResult", "JsonResult", "HTMLResult", "EmptyResult"],
    correct: 2,
    explanation: "HTMLResult does NOT exist in ASP.NET MVC. The correct result for returning HTML views is ViewResult (returned by View()). Other valid results include ContentResult, RedirectResult, HttpNotFoundResult.",
    whyWrong: ["FileContentResult IS valid — returns file content.", "JsonResult IS valid — returns JSON data.", "EmptyResult IS valid — returns empty response."],
    tip: "MVC ActionResult types: ViewResult, PartialViewResult, JsonResult, FileResult, RedirectResult, ContentResult, EmptyResult, HttpNotFoundResult. No 'HTMLResult'!"
  },
  {
    question: "Which jQuery statement selects the DOM element with a class of 'testClass'?",
    options: ["$('testClass')", "$(testClass)", "$('$testClass')", "$('.testClass')"],
    correct: 3,
    explanation: "In jQuery, class selectors use a dot prefix: $('.testClass'). This follows CSS selector syntax. ID selectors use #: $('#myId'). Element selectors use the tag name: $('div').",
    whyWrong: ["$('testClass') selects an element with tag name 'testClass' — not a class.", "$(testClass) would look for a variable named testClass.", "$('$testClass') — $ inside quotes is not valid CSS selector syntax."],
    tip: "jQuery selectors: class='.name', id='#name', element='div', attribute='[attr=val]'. Same as CSS selectors!"
  },
  {
    question: "What is the difference between jQuery detach() and remove()?",
    options: [
      "detach() retains all jQuery data associated with removed elements; remove() does not",
      "remove() retains all jQuery data; detach() does not",
      "detach() calls remove() internally",
      "There is no difference — detach() is just an alias for remove()"
    ],
    correct: 0,
    explanation: "detach() removes elements from the DOM but KEEPS all jQuery data (events, data stored via .data()) attached to them. remove() removes elements AND destroys all associated jQuery data. Use detach() when you plan to re-insert the element later.",
    whyWrong: ["remove() destroys jQuery data — it does NOT retain it.", "detach() does not call remove() internally.", "They are different — detach() preserves data, remove() destroys it."],
    tip: "detach() = remove but keep data (for re-insertion). remove() = remove and destroy data (permanent removal)."
  },
  {
    question: "What selector retrieves only elements whose IDs end with 'txtTitle'?",
    options: ["$('div[id$=\"txtTitle\"]')", "$('div[$id=\"txtTitle\"]')", "$('div[id#=\"txtTitle\"]')", "None of the above"],
    correct: 0,
    explanation: "The attribute ends-with selector uses $= syntax: [attr$='value']. So $('div[id$=\"txtTitle\"]') selects all div elements whose id attribute ends with 'txtTitle'.",
    whyWrong: ["[$id=] — $ before attribute name is invalid CSS selector syntax.", "[id#=] — # is not a valid attribute selector operator.", "Option A is correct."],
    tip: "jQuery attribute selectors: [attr='val']=exact, [attr^='val']=starts with, [attr$='val']=ends with, [attr*='val']=contains."
  },
  {
    question: "From which class is the global.asax file derived?",
    options: ["HttpApplication", "HttpSession", "Global", "None of the above"],
    correct: 0,
    explanation: "The Global.asax code-behind class inherits from System.Web.HttpApplication. It handles application-level events like Application_Start, Application_End, Session_Start, Session_End, Application_Error.",
    whyWrong: ["HttpSession is not a class — HttpSessionState is, but global.asax doesn't inherit from it.", "Global is not a base class in ASP.NET.", "HttpApplication is the correct base class."],
    tip: "Global.asax inherits HttpApplication. Key events: Application_Start, Application_End, Session_Start, Session_End, Application_Error, Application_BeginRequest."
  },
  {
    question: "What will the action method 'public ActionResult Index() { ViewBag.Message = \"Welcome\"; return View(); }' do?",
    options: [
      "The return will result in an error",
      "/Views/Home/Index.cshtml is selected",
      "/Views/Home/Home.cshtml is selected",
      "/Views/Home/Default.cshtml is selected"
    ],
    correct: 1,
    explanation: "By convention, return View() in an action method named Index() inside HomeController looks for /Views/Home/Index.cshtml. MVC convention: /Views/{ControllerName}/{ActionName}.cshtml",
    whyWrong: ["No error — this is standard MVC convention.", "/Views/Home/Home.cshtml — view name matches action name, not controller name.", "/Views/Home/Default.cshtml — no convention uses 'Default'."],
    tip: "MVC view convention: return View() → /Views/{Controller}/{Action}.cshtml. return View('MyView') → /Views/{Controller}/MyView.cshtml."
  },
  {
    question: "To prevent unauthenticated users from accessing an ASP.NET application using forms authentication, what should you do?",
    options: [
      "Set a Page directive to redirect users to login page",
      "Set a Page directive to disallow anonymous users",
      "In Machine.config authorization section, set allow users to '?'",
      "In Web.config authorization section, set deny users to '?'"
    ],
    correct: 3,
    explanation: "In Web.config, add <deny users='?'/> in the <authorization> section. '?' represents anonymous (unauthenticated) users. This denies all anonymous access and redirects to the login page defined in forms authentication.",
    whyWrong: ["Page directives apply per-page, not application-wide.", "Page directives don't have an 'anonymous users' setting.", "Machine.config affects all applications on the server — too broad. Use Web.config."],
    tip: "Web.config: <deny users='?'/> = deny anonymous. <deny users='*'/> = deny all. <allow users='Admin'/> = allow specific user. '?' = anonymous, '*' = all."
  },
  {
    question: "For a stock ticker (updates every 15 min) and partial saves in a wizard, what approach should you use?",
    options: [
      "Use JavaScript to refresh the page every 15 minutes",
      "Use AJAX to make asynchronous calls to the server on a timer and auto-save",
      "Use jQuery to refresh the page every 15 minutes",
      "Use data validation annotations on the model"
    ],
    correct: 1,
    explanation: "AJAX is the correct approach for both requirements: (1) Use AJAX with a timer to fetch stock price without full page refresh. (2) Use AJAX to auto-save wizard data asynchronously. This provides a smooth user experience.",
    whyWrong: ["Full page refresh every 15 min is disruptive to the user.", "jQuery page refresh is still a full page refresh.", "Data validation annotations are for input validation, not for timers or auto-save."],
    tip: "AJAX = asynchronous partial page updates. Use setInterval() for timer-based AJAX calls. Better UX than full page refresh."
  },
  {
    question: "Which CSS property value is valid for the text-transform property?",
    options: ["lowercase", "20px", "line-through", "italic"],
    correct: 0,
    explanation: "text-transform accepts: none, capitalize, uppercase, lowercase, full-width. 'lowercase' converts all text to lowercase. '20px' is a size value, 'line-through' is for text-decoration, 'italic' is for font-style.",
    whyWrong: ["20px is a length value — used for font-size, not text-transform.", "line-through is a text-decoration value.", "italic is a font-style value."],
    tip: "text-transform: none | capitalize | uppercase | lowercase. text-decoration: underline | line-through | overline. font-style: italic | normal."
  },
  {
    question: "For separating server-side code from client-side code on an ASP.NET page, which programming model is used?",
    options: ["Code-Behind model", "In-Line model", "Separation model", "ClientServer model"],
    correct: 0,
    explanation: "The Code-Behind model separates the HTML markup (.aspx file) from the server-side C# code (.aspx.cs file). This promotes separation of concerns and makes code more maintainable.",
    whyWrong: ["In-Line model mixes code and HTML in the same file — the opposite of separation.", "Separation model is not a standard ASP.NET term.", "ClientServer model is not a standard ASP.NET term."],
    tip: "Code-Behind: .aspx (HTML) + .aspx.cs (C# code) = separation. In-Line: code inside <% %> tags in the .aspx file."
  },
  {
    question: "Which methods are used for printing trace messages in ASP.NET? (Choose 2)",
    options: ["Trace.Write()", "Trace.WriteWarn()", "Trace.WriteLine()", "Trace.Warn()"],
    correct: [0, 3],
    explanation: "Trace.Write() writes a normal trace message. Trace.Warn() writes a warning trace message (displayed in red in the trace output). These are the two standard methods for ASP.NET page tracing.",
    whyWrong: ["Trace.WriteWarn() does not exist — it's Trace.Warn().", "Trace.WriteLine() does not exist in ASP.NET tracing — that's Console.WriteLine()."],
    tip: "ASP.NET Tracing: Trace.Write(message) = normal. Trace.Warn(message) = warning (red). Enable with <%@ Page Trace='true' %> or in web.config."
  },
  {
    question: "State True or False: In Scrum projects, work moves forward via a series of iterations called sprints.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. Scrum is an Agile framework where work is organized into fixed-length iterations called Sprints (typically 1-4 weeks). Each sprint delivers a potentially shippable product increment.",
    whyWrong: ["FALSE is incorrect — sprints are the fundamental unit of work in Scrum."],
    tip: "Scrum: Sprint (iteration), Product Backlog (all work), Sprint Backlog (sprint work), Daily Standup, Sprint Review, Sprint Retrospective."
  },
  {
    question: "Which of these statements are true about version control systems?\n1. Git is a distributed version control system.\n2. TFVC is a centralized version control system.",
    options: [
      "Statement 1 True, Statement 2 False",
      "Statement 1 True, Statement 2 True",
      "Statement 1 False, Statement 2 False",
      "Statement 1 False, Statement 2 True"
    ],
    correct: 1,
    explanation: "Both are TRUE. Git is distributed — every developer has a full copy of the repository. TFVC (Team Foundation Version Control) is centralized — there is one central server and developers check out files from it.",
    whyWrong: ["Statement 2 is also true — TFVC is centralized.", "Statement 1 is also true — Git is distributed.", "Both are true."],
    tip: "Distributed VCS: Git, Mercurial (full local copy). Centralized VCS: TFVC, SVN (single central server)."
  },
  {
    question: "State True or False: Continuous Integration ensures bugs are caught earlier in the development cycle, making them less expensive to fix.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. CI (Continuous Integration) automatically builds and tests code on every commit. This catches bugs immediately when they are introduced — much cheaper to fix than bugs found late in the cycle.",
    whyWrong: ["FALSE is incorrect — early bug detection is a core benefit of CI."],
    tip: "CI benefits: early bug detection, faster feedback, reduced integration problems, always-deployable codebase. Tools: Jenkins, Azure DevOps, GitHub Actions."
  },
  {
    question: "In HTML5, you can embed SVG elements directly into an HTML page.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. HTML5 supports inline SVG — you can embed <svg> elements directly in HTML without any plugin or external file. This allows scalable vector graphics to be part of the DOM and styled with CSS.",
    whyWrong: ["FALSE is incorrect — HTML5 fully supports inline SVG."],
    tip: "HTML5 new features: inline SVG, Canvas, Web Workers, WebSockets, Local Storage, Geolocation, Audio/Video elements, Semantic elements."
  },
  {
    question: "Which of the following is the correct way to define the ServiceHost object in WCF?",
    options: [
      "ServiceHost myHost = new ServiceHost(MyService, baseAddress)",
      "ServiceHost myHost = new ServiceHost(typeof(MyService), baseAddress)",
      "ServiceHost myHost = new ServiceHost(MyService)",
      "ServiceHost myHost = new ServiceHost(baseAddress)"
    ],
    correct: 1,
    explanation: "ServiceHost constructor takes the SERVICE TYPE (using typeof()) and optional base addresses. typeof(MyService) passes the Type object, not an instance. This is the correct WCF ServiceHost instantiation.",
    whyWrong: ["MyService without typeof() passes an instance, not a type — incorrect.", "ServiceHost requires at least the service type — baseAddress alone is insufficient.", "ServiceHost needs the service type as first parameter."],
    tip: "WCF ServiceHost: new ServiceHost(typeof(ServiceClass), new Uri(baseAddress)). Always use typeof() for the service type."
  },
  {
    question: "When a WCF service is configured as Singleton, what happens?",
    options: [
      "Per Call — new instance per request",
      "Per Session — one instance per client session",
      "Single Ton — all clients connect to the same shared service instance",
      "None of the above"
    ],
    correct: 2,
    explanation: "Singleton instance mode means ONE instance of the service handles ALL client requests. All clients share the same service instance regardless of which endpoint they connect to. Use [ServiceBehavior(InstanceContextMode = InstanceContextMode.Single)].",
    whyWrong: ["PerCall creates a new instance for each request.", "PerSession creates one instance per client session.", "Singleton is the correct answer."],
    tip: "WCF InstanceContextMode: PerCall (new per request), PerSession (one per session), Single (one for all). Default is PerSession."
  }
];

// Merge all ASP.NET questions
const allAspnetQuestions = [...aspnetQuestions, ...aspnetQuestions2, ...aspnetQuestions3];

// ===== BATCH 3: Missing ASP.NET/Web questions =====
const aspnetBatch3 = [
  {
    question: "How do you force a word wrap using CSS3?",
    options: ["word-wrap: break-word;", "text-wrap: break-word;", "text-wrap: force;", "text-width: set;"],
    correct: 0,
    explanation: "word-wrap: break-word (also known as overflow-wrap: break-word in CSS3) forces long words to break and wrap to the next line. This prevents text from overflowing its container.",
    whyWrong: ["text-wrap: break-word — text-wrap is not a standard CSS property.", "text-wrap: force — not a valid CSS property.", "text-width: set — not a valid CSS property."],
    tip: "CSS word wrapping: word-wrap: break-word (legacy) = overflow-wrap: break-word (modern). word-break: break-all breaks at any character."
  },
  {
    question: "Which statements are true about HTML5 Web Workers? (1-executes JS asynchronously, 2-runs in background without affecting performance, 3-check support with typeof(Worker), 4-correct syntax: w = new Worker('demo_workers.js'))",
    options: ["Only 1 & 4", "Only 2 and 3", "All 1, 2, 3 and 4", "Only 1, 2 and 3"],
    correct: 2,
    explanation: "All four statements are TRUE. Web Workers: (1) execute JS asynchronously in background threads. (2) don't block the main UI thread. (3) check support with typeof(Worker) !== 'undefined'. (4) created with new Worker('file.js').",
    whyWrong: ["Only 1&4 misses 2 and 3.", "Only 2&3 misses 1 and 4.", "Only 1,2,3 misses statement 4."],
    tip: "Web Workers: background JS execution, no DOM access, communicate via postMessage(). Check: if(typeof(Worker) !== 'undefined') { w = new Worker('worker.js'); }"
  },
  {
    question: "A developer needs to validate a promotion code that must be divisible by 2. Which CustomValidator server-side code is correct?",
    options: [
      "if(args.Value % 2 != 0) { args.IsValid = false; }",
      "if(Convert.ToInt32(args.Value) % 2 != 0) { args.IsValid = false; }",
      "if(args.Value != 2) { args.IsValid = false; }",
      "if(args.Value / 2 != 0) { args.IsValid = false; }"
    ],
    correct: 1,
    explanation: "Option B is correct: args.Value is a string, so Convert.ToInt32() converts it to int first, then % 2 checks divisibility. Option A would fail because args.Value is a string and % operator on string causes error.",
    whyWrong: ["args.Value is a string — you cannot use % directly on it without conversion.", "args.Value != 2 checks equality, not divisibility.", "Division check is wrong logic for divisibility."],
    tip: "CustomValidator: args.Value is always a STRING. Convert it before numeric operations. args.IsValid = false means validation failed."
  },
  {
    question: "What is the best way to intercept every request for an image and add a watermark?",
    options: [
      "An HTTP module handling the AuthorizeRequest event",
      "A custom HTTP handler set to handle htm and html pages",
      "A custom HTTP handler configured to serve png and jpg files",
      "An HTTP module handling the PostRequestHandlerExecute event"
    ],
    correct: 2,
    explanation: "A custom HTTP handler configured to serve png and jpg files is the best approach. The handler intercepts all image requests, processes the image to add a watermark, and returns the modified image.",
    whyWrong: ["HTTP module with AuthorizeRequest is for authorization, not image processing.", "Handling htm/html pages doesn't intercept image requests.", "PostRequestHandlerExecute fires after the handler — too late to modify the response."],
    tip: "HTTP Handler = process specific file types (images, PDFs). HTTP Module = intercept all requests for cross-cutting concerns (logging, auth)."
  },
  {
    question: "How can Value types and Reference types be defined?",
    options: [
      "Reference type variables can affect the same object referred to by another variable. Value type operations on variables do not affect other variables.",
      "Value types store a reference to the value's memory address, allocated on the heap. Reference types are allocated on the stack.",
      "None of the above",
      "Both are stored on the heap"
    ],
    correct: 0,
    explanation: "Option A is correct. Reference types: multiple variables can point to the same object — changing one affects others. Value types: each variable has its own copy — changing one does NOT affect others.",
    whyWrong: ["Option B has it backwards — value types are on stack, reference types on heap.", "Option A is correct.", "Both on heap is wrong — value types are on stack."],
    tip: "Value type = stack, own copy, changes don't affect others. Reference type = heap, shared reference, changes affect all references to same object."
  },
  {
    question: "What is the difference between Namespace and Assembly?",
    options: [
      "Assembly is physical grouping of logical units. Namespace logically groups classes. Namespace can span multiple assemblies.",
      "Assembly is logical grouping of physical units. Namespace physically groups classes.",
      "Assembly is logical grouping of logical units. Namespace logically groups classes. Namespace can span one assembly.",
      "Assembly is physical grouping of logical units. Namespace physically groups classes."
    ],
    correct: 0,
    explanation: "Assembly = physical grouping (a .dll or .exe file). Namespace = logical grouping of related classes. A namespace CAN span multiple assemblies (e.g., System namespace exists across multiple .NET assemblies).",
    whyWrong: ["Option B reverses the definitions.", "Option C says namespace spans one assembly — wrong, it can span multiple.", "Option D says namespace physically groups — wrong, it's logical."],
    tip: "Assembly = physical (.dll/.exe file). Namespace = logical (code organization). One assembly can have multiple namespaces. One namespace can span multiple assemblies."
  },
  {
    question: "Which code snippet specifies a custom data type to a property using DataAnnotations?",
    options: [
      "[DataType(Custom)] public object SSN { get; set; }",
      "[DataType(Type.Custom)] public object SSN { get; set; }",
      "[DataType.Custom] public object SSN { get; set; }",
      "[DataType(DataType.Custom)] public object SSN { get; set; }"
    ],
    correct: 3,
    explanation: "[DataType(DataType.Custom)] is the correct syntax. DataType is both the attribute class and the enum. DataType.Custom is the enum value. The attribute takes the enum value as a parameter.",
    whyWrong: ["[DataType(Custom)] — Custom alone is not valid without the DataType enum prefix.", "[DataType(Type.Custom)] — Type.Custom doesn't exist.", "[DataType.Custom] — this is attribute property access syntax, not constructor call."],
    tip: "DataAnnotations: [DataType(DataType.EmailAddress)], [DataType(DataType.Password)], [DataType(DataType.Custom)]. Always use DataType.EnumValue."
  },
  {
    question: "As you design a sessionless state management system, what do you need to ensure your application manages? (Choose all that apply)",
    options: [
      "Access to the state management system (database, web service, etc.)",
      "The HTTP headers",
      "The session setting within the Web.config file",
      "An identifier used by the server to identify the request"
    ],
    correct: [0, 3],
    explanation: "For sessionless state management: (1) You need access to the state store (database/web service). (2) You need an identifier (like a token or cookie) to identify each request since there's no session. HTTP headers and session config are not the primary concerns.",
    whyWrong: ["HTTP headers alone don't manage state.", "Session settings in Web.config are for session-based state — not sessionless."],
    tip: "Sessionless state: use tokens (JWT), cookies, or URL parameters as identifiers. Store state in database or distributed cache."
  }
];

const allAspnetFinal = [...allAspnetQuestions, ...aspnetBatch3];

// ===== BATCH 8: Missing WCF, Web API, MVC questions =====
const aspnetBatch8 = [
  {
    question: "Complete the Web API code: [Route('Products/{id}')] public IHttpActionResult GetProduct(int id) { var product = products.FirstOrDefault((p) => p.ProductID == id); if (product == null) { return ___; } return Ok(product); }",
    options: ["NotFound()", "Null()", "Empty()", "BadRequest()"],
    correct: 0,
    explanation: "NotFound() returns HTTP 404 status when the requested resource is not found. In Web API, IHttpActionResult helper methods: Ok() = 200, NotFound() = 404, BadRequest() = 400, Created() = 201.",
    whyWrong: ["Null() is not a valid IHttpActionResult method.", "Empty() is not a valid IHttpActionResult method.", "BadRequest() = 400 (invalid request), not 404 (not found)."],
    tip: "Web API IHttpActionResult: Ok(data)=200, NotFound()=404, BadRequest()=400, Created(uri,data)=201, Unauthorized()=401, InternalServerError()=500."
  },
  {
    question: "Identify the URL that would call the Get() method in this Web API controller:\n[Route('Products')] public IEnumerable<Product> Get() { return products; }",
    options: ["http://localhost:1234/api/Get", "http://localhost:1234/Get", "http://localhost:1234/api/Products", "http://localhost:1234/Products"],
    correct: 3,
    explanation: "The [Route('Products')] attribute sets the route to 'Products'. With attribute routing, the URL is http://localhost:1234/Products. The 'api/' prefix is only added when using convention-based routing with the default api/{controller} template.",
    whyWrong: ["api/Get — route is 'Products' not 'Get'.", "localhost/Get — route is 'Products'.", "api/Products — attribute routing doesn't add 'api/' prefix automatically."],
    tip: "Attribute routing: [Route('Products')] → URL is /Products. Convention routing: api/{controller} → URL is /api/Products. They work differently."
  },
  {
    question: "Amogh passes data via: Response.Redirect('Display.aspx?id=101&name=ABC'). Which code reads the query string?",
    options: [
      "int id = Convert.ToInt32(Request.QueryString['a'])",
      "int id = Convert.ToInt32(Request.QueryString['id']); string name = Request.QueryString['name'];",
      "int id = Int32.Parse(Request['id'])",
      "string data = Request.Form['id']"
    ],
    correct: 1,
    explanation: "Request.QueryString['paramName'] reads query string parameters. For URL 'Display.aspx?id=101&name=ABC': Request.QueryString['id'] = '101', Request.QueryString['name'] = 'ABC'. Convert.ToInt32() converts string to int.",
    whyWrong: ["Request.QueryString['a'] — parameter name is 'id', not 'a'.", "Request['id'] works but Request.QueryString is more explicit.", "Request.Form reads POST form data, not query string."],
    tip: "Query string: Request.QueryString['key']. Form data: Request.Form['key']. Both: Request['key']. Always convert types: Convert.ToInt32(), etc."
  },
  {
    question: "Observe the below code:\npublic class HomeController : Controller {\n  public ContentResult Index() {\n    return Content('<h1>Hello</h1>');\n  }\n}\nWhat would the browser display?",
    options: ["Hello", "<h1>Hello</h1>", "Hello (in h1 size)", "Error"],
    correct: 2,
    explanation: "ContentResult returns the string as-is with content type text/html. The browser renders '<h1>Hello</h1>' as HTML, displaying 'Hello' in heading 1 size. The HTML tags are interpreted by the browser.",
    whyWrong: ["'Hello' without formatting — browser renders the h1 tag.", "<h1>Hello</h1> as text — browser renders HTML, not shows tags.", "No error — ContentResult is valid."],
    tip: "ContentResult: return Content('<h1>Hello</h1>') → browser renders HTML. return Content('<h1>Hello</h1>', 'text/plain') → browser shows tags as text."
  },
  {
    question: "When a WCF service is configured as _______, all clients connect to the same shared service instance.",
    options: ["Per Call", "Per Session", "Single Ton (Singleton)", "None of the above"],
    correct: 2,
    explanation: "Singleton (Single Ton) instance mode means ONE instance of the service handles ALL client requests. All clients share the same service instance regardless of which endpoint they connect to.",
    whyWrong: ["PerCall creates a new instance for each request.", "PerSession creates one instance per client session.", "Singleton is the correct answer."],
    tip: "WCF InstanceContextMode: PerCall=new per request, PerSession=one per session, Single=one for all clients. Set via [ServiceBehavior(InstanceContextMode=...)]."
  }
];

const allAspnetFinal2 = [...allAspnetFinal, ...aspnetBatch8];

// ===== BATCH C: Missing ASP.NET questions =====
const aspnetBatchC = [
  {
    question: "Om wants to clean up and exit the session. Which code snippet should you recommend?",
    options: [
      "protected void Session_End(object sender, EventArgs e) { Session.Abandon(); }",
      "protected void Session_Start(object sender, EventArgs e) { Session.Abandon(); }",
      "protected void Application_End(object sender, EventArgs e) { Session.Abandon(); }",
      "protected void Application_Start(object sender, EventArgs e) { Session.Abandon(); }"
    ],
    correct: 0,
    explanation: "Session_End is the correct event in Global.asax to clean up when a session ends. Session.Abandon() explicitly terminates the session and releases its resources immediately.",
    whyWrong: ["Session_Start fires when a session BEGINS — wrong event.", "Application_End fires when the entire application ends — not per session.", "Application_Start fires when the app starts — wrong event."],
    tip: "Session events: Session_Start (begin), Session_End (end). Application events: Application_Start, Application_End. Use Session.Abandon() to kill a session."
  },
  {
    question: "What is the simplest way to create an event handler for the default event of a server control in Design view?",
    options: [
      "Open the code-behind page and write the code",
      "Right-click the control and select Create Handler",
      "Drag an event handler from the ToolBox to the desired control",
      "Double-click the control"
    ],
    correct: 3,
    explanation: "Double-clicking a server control in Design view automatically creates the default event handler in the code-behind file and switches to it. This is the fastest and simplest way in Visual Studio.",
    whyWrong: ["Opening code-behind manually is slower.", "Right-click doesn't have a 'Create Handler' option directly.", "You cannot drag event handlers from the ToolBox."],
    tip: "Double-click control in Design view = auto-creates default event handler. For non-default events, use the Properties window Events tab (lightning bolt icon)."
  },
  {
    question: "When creating a custom HTTP handler, what parameter is passed into the ProcessRequest method?",
    options: ["object, EventArgs", "HttpApplication", "HttpContext", "Object"],
    correct: 2,
    explanation: "The IHttpHandler interface's ProcessRequest method takes an HttpContext parameter. HttpContext provides access to Request, Response, Session, Server, and all other HTTP context objects.",
    whyWrong: ["object, EventArgs is the signature for event handlers, not HTTP handlers.", "HttpApplication is passed to HTTP modules, not handlers.", "Object (generic) is too vague — it's specifically HttpContext."],
    tip: "IHttpHandler: void ProcessRequest(HttpContext context) and bool IsReusable { get; }. These two members must be implemented."
  },
  {
    question: "You need to implement a web farm where servers share session state. What should you implement?",
    options: ["ASP.NET in-process session state", "A local database per server", "A state server", "Session ID only"],
    correct: 2,
    explanation: "In a web farm, a State Server (ASP.NET State Service) stores session state centrally so all servers in the farm can access the same session data. This ensures session persistence across server requests.",
    whyWrong: ["In-process session state is per-server — not shared across the farm.", "A local database per server won't share state across the farm.", "Session ID alone doesn't store state — it just identifies the session."],
    tip: "Web farm session options: StateServer (central state service), SQLServer (database), Custom provider. InProc only works for single server."
  },
  {
    question: "To prevent unauthenticated users from accessing an ASP.NET application using forms authentication, what should you do?",
    options: [
      "Set a Page directive in the start page to redirect users to login",
      "Set a Page directive to disallow anonymous users",
      "In Machine.config authorization section, set allow users to '?'",
      "In Web.config authorization section, set deny users to '?'"
    ],
    correct: 3,
    explanation: "In Web.config, add <deny users='?'/> in the <authorization> section. '?' represents anonymous (unauthenticated) users. This denies all anonymous access and redirects to the login page defined in forms authentication.",
    whyWrong: ["Page directives apply per-page, not application-wide.", "Page directives don't have an 'anonymous users' setting.", "Machine.config affects all applications on the server — too broad. Use Web.config."],
    tip: "Web.config: <deny users='?'/> = deny anonymous. <deny users='*'/> = deny all. '?' = anonymous users, '*' = all users."
  },
  {
    question: "For a stock ticker (updates every 15 min) and partial saves in a wizard, what approach should you use?",
    options: [
      "Use JavaScript to refresh the page every 15 minutes",
      "Use AJAX to make asynchronous calls on a timer and auto-save",
      "Use jQuery to refresh the page every 15 minutes",
      "Use data validation annotations on the model"
    ],
    correct: 1,
    explanation: "AJAX is the correct approach: (1) Use AJAX with a timer to fetch stock price without full page refresh. (2) Use AJAX to auto-save wizard data asynchronously. This provides a smooth user experience without page reloads.",
    whyWrong: ["Full page refresh every 15 min is disruptive to the user.", "jQuery page refresh is still a full page refresh.", "Data validation annotations are for input validation, not timers or auto-save."],
    tip: "AJAX = asynchronous partial page updates. Use setInterval() for timer-based AJAX calls. Better UX than full page refresh."
  },
  {
    question: "A developer needs to validate a promotion code that must be divisible by 2. Which CustomValidator server-side code is correct?",
    options: [
      "if(args.Value % 2 != 0) { args.IsValid = false; }",
      "if(Convert.ToInt32(args.Value) % 2 != 0) { args.IsValid = false; }",
      "if(args.Value != 2) { args.IsValid = false; }",
      "if(args.Value / 2 != 0) { args.IsValid = false; }"
    ],
    correct: 1,
    explanation: "Option B is correct: args.Value is always a STRING, so Convert.ToInt32() converts it to int first, then % 2 checks divisibility. Option A fails because you cannot use % directly on a string.",
    whyWrong: ["args.Value is a string — you cannot use % directly on it without conversion.", "args.Value != 2 checks equality, not divisibility.", "Division check is wrong logic for divisibility."],
    tip: "CustomValidator: args.Value is always a STRING. Convert it before numeric operations. args.IsValid = false means validation failed."
  },
  {
    question: "From which class is the global.asax file derived?",
    options: ["HttpApplication", "HttpSession", "Global", "None of the above"],
    correct: 0,
    explanation: "The Global.asax code-behind class inherits from System.Web.HttpApplication. It handles application-level events like Application_Start, Application_End, Session_Start, Session_End, Application_Error.",
    whyWrong: ["HttpSession is not a class — HttpSessionState is, but global.asax doesn't inherit from it.", "Global is not a base class in ASP.NET.", "HttpApplication is the correct base class."],
    tip: "Global.asax inherits HttpApplication. Key events: Application_Start, Application_End, Session_Start, Session_End, Application_Error, Application_BeginRequest."
  }
];

const allAspnetFinal3 = [...allAspnetFinal2, ...aspnetBatchC];

// ===== BATCH G2: Final missing ASP.NET + Testing =====
const aspnetBatchG2 = [
  {
    question: "For a stock ticker (updates every 15 min) and partial saves in a wizard, what is the best approach?",
    options: [
      "Use JavaScript to refresh the page every 15 minutes and manage wizard buttons",
      "Use AJAX to make asynchronous calls to the server on a timer for stock price and auto-save wizard data",
      "Use jQuery to refresh the page every 15 minutes",
      "Use data validation annotations on the model to validate stock price every 15 minutes"
    ],
    correct: 1,
    explanation: "AJAX is the correct approach for both requirements: (1) Use AJAX with a timer (setInterval) to fetch stock price without full page refresh. (2) Use AJAX to auto-save wizard data asynchronously as user navigates. This provides the best user experience.",
    whyWrong: ["Full page refresh every 15 min is disruptive — user loses context.", "jQuery page refresh is still a full page refresh.", "Data validation annotations are for input validation, not timers or auto-save."],
    tip: "AJAX = asynchronous partial page updates. Use setInterval() for timer-based AJAX calls. Better UX than full page refresh."
  }
];
const allAspnetFinal4 = [...allAspnetFinal3, ...aspnetBatchG2];

// ===== Final missing ASP.NET questions =====
const aspnetFinalExtra = [
  {
    question: "Amogh passes data via Response.Redirect('Display.aspx?id=101&name=ABC'). Which code correctly reads the query string?",
    options: [
      "int id = Convert.ToInt32(Request.QueryString['a'])",
      "int id = Convert.ToInt32(Request.QueryString['id']); string name = Request.QueryString['name'];",
      "int id = Int32.Parse(Request['id'])",
      "string data = Request.Form['id']"
    ],
    correct: 1,
    explanation: "Request.QueryString['paramName'] reads query string parameters. For URL 'Display.aspx?id=101&name=ABC': Request.QueryString['id'] = '101', Request.QueryString['name'] = 'ABC'. Convert.ToInt32() converts string to int.",
    whyWrong: ["Request.QueryString['a'] — parameter name is 'id', not 'a'.", "Request['id'] works but Request.QueryString is more explicit and correct.", "Request.Form reads POST form data, not query string parameters."],
    tip: "Query string: Request.QueryString['key']. Form data: Request.Form['key']. Both: Request['key']. Always convert types: Convert.ToInt32(), etc."
  }
];
const allAspnetFinal5 = [...allAspnetFinal4, ...aspnetFinalExtra];
