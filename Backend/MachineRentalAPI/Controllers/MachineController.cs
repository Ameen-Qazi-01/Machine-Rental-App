using Microsoft.AspNetCore.Mvc;
using MachineRentalAPI.Models;
using MachineRentalAPI.Data;
using System.Linq;

namespace MachineRentalAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MachineController : ControllerBase
    {
        // GET ALL
        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(MachineData.Machines);
        }

        // GET BY ID
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var machine = MachineData.Machines.FirstOrDefault(m => m.Id == id);

            if (machine == null)
                return NotFound("Machine not found");

            return Ok(machine);
        }

        // ADD MACHINE
        [HttpPost]
        public IActionResult AddMachine(Machine machine)
        {
            machine.Id = MachineData.Machines.Count + 1;
            MachineData.Machines.Add(machine);

            return Ok(machine);
        }

        // UPDATE MACHINE
        [HttpPut("{id}")]
        public IActionResult UpdateMachine(int id, Machine updatedMachine)
        {
            var machine = MachineData.Machines.FirstOrDefault(m => m.Id == id);

            if (machine == null)
                return NotFound("Machine not found");

            machine.Name = updatedMachine.Name;
            machine.RentPerDay = updatedMachine.RentPerDay;
            machine.IsAvailable = updatedMachine.IsAvailable;

            return Ok(machine);
        }

        // DELETE MACHINE
        [HttpDelete("{id}")]
        public IActionResult DeleteMachine(int id)
        {
            var machine = MachineData.Machines.FirstOrDefault(m => m.Id == id);

            if (machine == null)
                return NotFound("Machine not found");

            MachineData.Machines.Remove(machine);

            return Ok("Deleted successfully");
        }
    }
}