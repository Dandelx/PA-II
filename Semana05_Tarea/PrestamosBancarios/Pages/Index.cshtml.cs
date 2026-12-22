using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace PrestamosBancarios.Pages
{
    public class IndexModel : PageModel
    {
        [BindProperty]
        public string Cliente { get; set; } = string.Empty;

        [BindProperty]
        public decimal MontoPrestamo { get; set; }

        [BindProperty]
        public decimal TasaInteres { get; set; }

        [BindProperty]
        public int NumeroCuotas { get; set; }

        public List<Cuota> ListaCuotas { get; set; } = new List<Cuota>();
        public bool MostrarCronograma { get; set; } = false;

        public void OnGet()
        {
        }

        public IActionResult OnPost()
        {
            if (string.IsNullOrWhiteSpace(Cliente) || MontoPrestamo <= 0 || TasaInteres < 0 || NumeroCuotas <= 0)
            {
                return Page();
            }

            decimal tasa = TasaInteres / 100;
            decimal saldoPendiente = MontoPrestamo;
            decimal totalCuota;

            if (tasa == 0)
            {
                totalCuota = Math.Round(MontoPrestamo / NumeroCuotas, 2);
            }
            else
            {
                double factor = Math.Pow((double)(1 + tasa), -NumeroCuotas);
                totalCuota = Math.Round(MontoPrestamo * tasa / (1 - (decimal)factor), 2);
            }

            for (int i = 1; i <= NumeroCuotas; i++)
            {
                decimal interes = Math.Round(saldoPendiente * tasa, 2);
                decimal capitalPagado = Math.Round(totalCuota - interes, 2);

                if (i == NumeroCuotas)
                {
                    capitalPagado = saldoPendiente;
                }

                decimal total = Math.Round(capitalPagado + interes, 2);
                saldoPendiente = Math.Round(saldoPendiente - capitalPagado, 2);

                if (saldoPendiente < 0)
                {
                    saldoPendiente = 0;
                }

                Cuota cuota = new Cuota
                {
                    Numero = i,
                    CapitalPagado = capitalPagado,
                    Interes = interes,
                    TotalCuota = total,
                    CapitalPendiente = saldoPendiente,
                    Fecha = DateTime.Today.AddMonths(i).ToString("dd/MM/yyyy")
                };

                ListaCuotas.Add(cuota);
            }

            MostrarCronograma = true;
            return Page();
        }
    }
}
